"""Quorali video-plan entitlements and monthly source-video usage."""
import threading
from datetime import datetime, timezone

import sqlalchemy as sa

from . import config, ctx, db

CATALOG = (
    {"id": "free", "name": "Free", "price": 0, "videos": 3, "quality": 720, "watermark": True, "available": True},
    {"id": "starter", "name": "Starter", "price": 10, "videos": 10, "quality": 1080, "watermark": False, "available": False},
    {"id": "growth", "name": "Growth", "price": 20, "videos": 20, "quality": 1080, "watermark": False, "available": False},
    {"id": "studio", "name": "Studio", "price": 30, "videos": 30, "quality": 1080, "watermark": False, "available": False},
)
FREE = CATALOG[0]
ADMIN_PRO = {"id": "admin-pro", "name": "Admin Pro", "price": 0, "videos": None, "quality": 1080,
             "watermark": False, "available": True}
_lock = threading.Lock()


class PlanLimitExceeded(ValueError):
    """The account has used its included source videos for this month."""


def _period(now=None):
    now = now or datetime.now(timezone.utc)
    return now.strftime("%Y-%m")


def _next_period(now=None):
    now = now or datetime.now(timezone.utc)
    year, month = (now.year + 1, 1) if now.month == 12 else (now.year, now.month + 1)
    return datetime(year, month, 1, tzinfo=timezone.utc)


def _reset_label():
    return _next_period().strftime("%B %d, %Y").replace(" 0", " ")


def entitlement(uid=None):
    """Local installs stay unlimited; active admins get Pro, and other accounts get Free."""
    if not config.ACCOUNTS:
        return None
    uid = uid or ctx.uid()
    with db.engine.connect() as c:
        admin = c.execute(sa.select(db.users.c.id).where(
            db.users.c.id == uid, db.users.c.is_admin == sa.true(), db.users.c.disabled == sa.false()
        )).first()
    if admin:
        return ADMIN_PRO
    return FREE


def _used(c, uid, period):
    return int(c.execute(sa.select(sa.func.count()).select_from(db.video_usage).where(
        db.video_usage.c.user_id == uid, db.video_usage.c.period == period)).scalar_one())


def ensure_available(uid=None):
    uid = uid or ctx.uid()
    plan = entitlement(uid)
    if not plan or plan["videos"] is None:
        return
    with db.engine.connect() as c:
        used = _used(c, uid, _period())
    if plan["videos"] is not None and used >= plan["videos"]:
        raise PlanLimitExceeded(
            f"You've used all {plan['videos']} source videos in this month's Free plan. "
            f"Your allowance renews on {_reset_label()}."
        )


def reserve(uid, job_id):
    """Count one accepted source video; the account row serializes reservations across workers."""
    plan = entitlement(uid)
    if not plan:
        return
    period = _period()
    with _lock, db.engine.begin() as c:
        account = c.execute(sa.select(db.users.c.id).where(db.users.c.id == uid).with_for_update()).first()
        if not account:
            raise RuntimeError("The signed-in account could not be found.")
        exists = c.execute(sa.select(db.video_usage.c.job_id).where(
            db.video_usage.c.user_id == uid, db.video_usage.c.job_id == job_id)).first()
        if exists:
            return
        used = _used(c, uid, period)
        if plan["videos"] is not None and used >= plan["videos"]:
            raise PlanLimitExceeded(
                f"You've used all {plan['videos']} source videos in this month's Free plan. "
                f"Your allowance renews on {_reset_label()}."
            )
        c.execute(db.video_usage.insert().values(user_id=uid, job_id=job_id, period=period,
                                                 created_at=datetime.now(timezone.utc).timestamp()))


def release(uid, job_id):
    """Undo a reservation when the source could not be accepted."""
    with _lock, db.engine.begin() as c:
        result = c.execute(db.video_usage.delete().where(
            db.video_usage.c.user_id == uid, db.video_usage.c.job_id == job_id))
    return result.rowcount > 0


def summary(uid=None):
    uid = uid or ctx.uid()
    plan = entitlement(uid)
    if not plan:
        return {"enabled": False, "plans": list(CATALOG)}
    unlimited = plan["videos"] is None
    with db.engine.connect() as c:
        used = _used(c, uid, _period())
    return {
        "enabled": True,
        "current": plan["id"],
        "name": plan["name"],
        "used": used,
        "limit": plan["videos"],
        "remaining": None if unlimited else max(0, plan["videos"] - used),
        "unlimited": unlimited,
        "period": _period(),
        "resets_at": _next_period().isoformat(),
        "quality": plan["quality"],
        "watermark": plan["watermark"],
        "plans": [*CATALOG, ADMIN_PRO] if unlimited else list(CATALOG),
    }
