import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#e7e2d9] bg-[#efede6] text-[#555750]">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <Link href="/" className="inline-flex items-center gap-3 text-[#262923]"><span className="grid h-9 w-9 place-items-center rounded-full bg-[#315bff] font-serif text-lg font-bold text-white">q</span><span className="leading-tight"><span className="block text-[15px] font-bold tracking-[0.12em]">QUORALI</span><span className="block text-[10px] tracking-[0.25em] text-[#74756e]">MEDIA</span></span></Link>
          <p className="mt-5 max-w-sm text-sm leading-6">Thoughtful video editing and content production for people with something to say.</p>
        </div>
        <div><h3 className="mb-4 text-xs font-bold uppercase tracking-[0.12em] text-[#292b26]">Services</h3><div className="flex flex-col gap-3 text-sm"><Link href="/gaming">Gaming</Link><Link href="/podcast">Podcasts</Link><Link href="/creator">Creators</Link><Link href="/business">Businesses</Link></div></div>
        <div><h3 className="mb-4 text-xs font-bold uppercase tracking-[0.12em] text-[#292b26]">Studio</h3><div className="flex flex-col gap-3 text-sm"><Link href="/industries">Industries</Link><Link href="/work">Selected work</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link></div></div>
        <div><h3 className="mb-4 text-xs font-bold uppercase tracking-[0.12em] text-[#292b26]">Information</h3><div className="flex flex-col gap-3 text-sm"><Link href="/pricing">Pricing</Link><Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms</Link><Link href="/cookies">Cookie Policy</Link></div></div>
      </div>
      <div className="border-t border-[#dcd8ce]"><div className="mx-auto flex max-w-[1240px] flex-col gap-2 px-5 py-5 text-xs sm:flex-row sm:justify-between lg:px-8"><p>© 2026 Quorali Media. All rights reserved.</p><a href="mailto:hello@quoralimedia.com">hello@quoralimedia.com</a></div></div>
    </footer>
  );
}
