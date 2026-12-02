"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { clippingAppLoginUrl, clippingAppSignupUrl } from "@/lib/clipping-app-url";

const links = [
  ["How it works", "/#how-it-works"],
  ["Examples", "/work"],
  ["Pricing", "/pricing"],
  ["FAQ", "/#faq"],
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const primaryCtaHref = clippingAppSignupUrl ?? "/contact";
  const primaryCtaLabel = clippingAppSignupUrl ? "Start free" : "Contact us";

  return (
    <header className="sticky top-0 z-50 border-b border-[#e7e2d9] bg-[#f7f5f0]/95 backdrop-blur">
      <div className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between px-5 lg:px-8">
        <Link href="/" className="flex items-center gap-3 text-[#262923]" aria-label="Quorali Media home">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-[#315bff] font-serif text-lg font-bold text-white">q</span>
          <span className="leading-tight"><span className="block text-[15px] font-bold tracking-[0.12em]">QUORALI</span><span className="block text-[10px] tracking-[0.25em] text-[#74756e]">MEDIA</span></span>
        </Link>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
          {links.map(([label, href]) => <Link key={label} href={href} className="text-[13px] font-medium text-[#555750] transition hover:text-[#315bff]">{label}</Link>)}
        </nav>
        <div className="hidden items-center gap-5 lg:flex">
          {clippingAppLoginUrl && <Link href={clippingAppLoginUrl} className="text-[13px] font-semibold text-[#30333e] transition hover:text-[#315bff]">Sign in</Link>}
          <Link href={primaryCtaHref} className="rounded-full bg-[#315bff] px-5 py-3 text-[13px] font-semibold text-white transition hover:bg-[#2446d8]">{primaryCtaLabel} <span aria-hidden="true">↗</span></Link>
        </div>
        <button className="grid h-10 w-10 place-items-center rounded-full border border-[#d9d4ca] text-[#282a25] lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">{open ? <X size={19} /> : <Menu size={19} />}</button>
      </div>
      {open && <nav className="border-t border-[#e7e2d9] bg-[#f7f5f0] px-5 py-4 lg:hidden" aria-label="Mobile navigation"><div className="mx-auto flex max-w-[1240px] flex-col gap-1">{links.map(([label, href]) => <Link key={label} href={href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-sm text-[#3e403a] hover:bg-[#eeebe4]">{label}</Link>)}{clippingAppLoginUrl && <Link href={clippingAppLoginUrl} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-sm font-semibold text-[#30333e] hover:bg-[#eeebe4]">Sign in</Link>}<Link href={primaryCtaHref} onClick={() => setOpen(false)} className="mt-2 rounded-full bg-[#315bff] px-5 py-3 text-center text-sm font-semibold text-white">{primaryCtaLabel}</Link></div></nav>}
    </header>
  );
}
