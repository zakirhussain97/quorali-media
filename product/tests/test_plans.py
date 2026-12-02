"""Free monthly video usage, account plan reporting, and export limits. Usage: test_plans.py <base> <root> <python>"""
import os
import subprocess
import sys
from io import BytesIO
from unittest.mock import patch

import httpx

BASE, ROOT, PY = sys.argv[1:4]
ORIGIN = {"Origin": BASE}
fails = []


def check(name, got, want=True):
    ok = want(got) if callable(want) else got == want
    print(("PASS " if ok else "FAIL ") + name + ("" if ok else f"   got {got!r}"))
    if not ok:
        fails.append(name)


c = httpx.Client(base_url=BASE, headers=ORIGIN, timeout=30)
email = "monthly-plan@example.com"
r = c.post("/api/auth/signup", json={"email": email, "password": "test-pass-123", "name": "Plan test"})
assert r.status_code == 200 and r.json().get("confirm"), r.text
subprocess.run(
    [PY, "-c", "import sqlalchemy as sa; from studio import auth, db; db.init(); "
     "uid = db.engine.connect().execute(sa.select(db.users.c.id).where(db.users.c.email == 'monthly-plan@example.com')).scalar(); "
     "auth.mark_verified(uid)"],
    cwd=ROOT, env=os.environ, check=True, capture_output=True,
)
r = c.post("/api/auth/login", json={"email": email, "password": "test-pass-123"})
assert r.status_code == 200, r.text
uid = r.json()["user"]["id"]

summary = c.get("/api/plan").json()
check("new accounts start on Free with three source videos", (summary["current"], summary["limit"], summary["used"]), ("free", 3, 0))
check("paid plans are listed but not selectable", [p["available"] for p in summary["plans"]], [True, False, False, False])

sys.path.insert(0, ROOT)
from studio import auth, ctx, db, jobs, plans  # noqa: E402

with ctx.as_user(uid):
    for i in range(3):
        plans.reserve(uid, f"source-{i}")
    plans.reserve(uid, "source-0")
    try:
        plans.reserve(uid, "source-4")
        limit_error = ""
    except plans.PlanLimitExceeded as e:
        limit_error = str(e)
    job = jobs.create({"type": "file", "path": "", "name": "quality-test.mp4"},
                      {"template": "b-cam", "quality": 2160}, enqueue=False)
    quality = (job["options"]["quality"], job["output_height"], job["watermark"])
    jobs.delete(job["id"])

check("a source is counted once, and the fourth reservation is refused",
      ("all 3 source videos" in limit_error, c.get("/api/plan").json()["used"]), (True, 3))
check("Free export settings cannot be raised by the client", quality, (720, 1280, True))
check("the link endpoint refuses more source videos", c.post(
    "/api/jobs", json={"url": "https://www.youtube.com/watch?v=abcdefghijk"}).status_code, 429)
check("the upload endpoint refuses before file bytes arrive", c.post(
    "/api/upload/start", json={"name": "video.mp4", "size": 1000}).status_code, 429)
check("usage details show the remaining allowance", (c.get("/api/plan").json()["remaining"],
                                                       c.get("/api/plan").json()["watermark"]), (0, True))

failure_user, _ = auth._create("upload-failure@example.com", "Upload failure", password_hash="x")
failure_uid = failure_user.id
with db.engine.begin() as cn:
    cn.execute(db.email_ok.insert().values(user_id=failure_uid, verified_at=1))
from starlette.datastructures import UploadFile
from studio import server  # noqa: E402

upload = UploadFile(filename="source.mp4", file=BytesIO(b"video"))
with ctx.as_user(failure_uid), patch.object(server, "_need_ai"), patch.object(server, "_job_slots"), \
        patch.object(server.shutil, "move", side_effect=OSError("disk full")):
    try:
        server.create_from_file(upload, options="{}", creator="")
        upload_failed = False
    except OSError:
        upload_failed = True
    check("a failed file move does not consume quota or leave a job",
          (upload_failed, plans.summary(failure_uid)["used"], jobs.list_jobs()), (True, 0, []))

admin_user, _ = auth._create("owner-plan@example.com", "Plan admin", password_hash="x")
admin_uid = admin_user.id
with db.engine.begin() as cn:
    cn.execute(db.users.update().where(db.users.c.id == admin_uid).values(is_admin=True))
with ctx.as_user(admin_uid):
    for i in range(5):
        plans.reserve(admin_uid, f"admin-source-{i}")
    admin_job = jobs.create({"type": "file", "path": "", "name": "admin-quality-test.mp4"},
                            {"template": "b-cam", "quality": 2160}, enqueue=False)
    admin_quality = (admin_job["options"]["quality"], admin_job["output_height"], admin_job["watermark"])
    jobs.delete(admin_job["id"])
admin_summary = plans.summary(admin_uid)
check("admins receive unlimited monthly Pro access",
      (admin_summary["current"], admin_summary["limit"], admin_summary["remaining"],
       admin_summary["used"], admin_summary["quality"], admin_summary["watermark"]),
      ("admin-pro", None, None, 5, 1080, False))
check("admin exports are 1080p without a watermark", admin_quality, (1080, 1920, False))

print("\nALL PASSED" if not fails else f"\n{len(fails)} FAILED: {fails}")
sys.exit(1 if fails else 0)
