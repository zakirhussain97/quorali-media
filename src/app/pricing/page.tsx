import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { plans } from "@/lib/pricing";
import { clippingAppSignupUrl } from "@/lib/clipping-app-url";

export default function PricingPage() {
  const signupHref = clippingAppSignupUrl ?? "/contact";

  return (
    <div className="min-h-screen bg-[#f7f5f0] text-[#292b26]">
      <SiteHeader />
      <main>
        <section className="border-b border-[#e7e2d9] bg-[#315bff] text-white">
          <div className="mx-auto max-w-[1240px] px-5 py-16 sm:py-20 lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#f8db61]">Pricing</p>
            <h1 className="mt-4 max-w-3xl text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl">A clear plan for every stage.</h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/80">Each allowance counts original source videos submitted for clipping. One source can produce several short clips.</p>
          </div>
        </section>
        <section className="mx-auto max-w-[1240px] px-5 py-12 sm:py-16 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {plans.map((plan, i) => <article key={plan.name} className={`flex min-h-[330px] flex-col border p-6 sm:p-7 ${i === 1 ? "border-[#315bff] bg-white shadow-[0_20px_50px_-35px_rgba(49,91,255,.55)]" : "border-[#e0dcd2] bg-white/70"}`}>
              <div className="flex items-center justify-between gap-2"><h2 className="text-xl font-bold">{plan.name}</h2><span className={`rounded-full px-3 py-1 text-[9px] font-bold uppercase tracking-[0.1em] ${plan.price === 0 ? "bg-[#b9ddc9] text-[#20243a]" : "bg-[#eeece6] text-[#73746d]"}`}>{plan.price === 0 ? "Available" : "Coming soon"}</span></div>
              <p className="mt-6 text-4xl font-semibold">${plan.price}<span className="text-sm font-normal text-[#777870]"> / month</span></p>
              <p className="mt-5 text-sm font-medium">{plan.description}</p>
              <p className="mt-2 text-sm leading-6 text-[#6c6d66]">{plan.videos} source videos each month</p>
              <ul className="mt-5 space-y-3 text-xs leading-5 text-[#555750]">
                <li className="flex gap-2"><Check size={15} className="shrink-0 text-[#315bff]" />Paste a supported link or upload a file</li>
                <li className="flex gap-2"><Check size={15} className="shrink-0 text-[#315bff]" />Review and export multiple clips per source</li>
                <li className="flex gap-2"><Check size={15} className="shrink-0 text-[#315bff]" />{plan.price === 0 ? "Up to 720p · Quorali watermark" : "Planned: up to 1080p · no watermark"}</li>
              </ul>
              {plan.price === 0
                ? <Link href={signupHref} className="mt-auto inline-flex items-center justify-between rounded-full bg-[#315bff] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#2446d8]">{clippingAppSignupUrl ? "Create a free account" : "Contact us"} <ArrowUpRight size={15} /></Link>
                : <span className="mt-auto rounded-full border border-[#d9d4ca] px-5 py-3 text-center text-sm font-semibold text-[#73746d]">Checkout is not available yet</span>}
            </article>)}
          </div>
          <p className="mt-7 rounded-2xl border border-[#f2d18a] bg-[#fff7e2] px-5 py-4 text-sm leading-6 text-[#5e512f]">Free accounts are available now. Paid tiers are planned, but billing is not connected and no payments are being taken.</p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
