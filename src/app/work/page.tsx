import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ShortFormPreview } from "@/components/short-form-preview";
import { clippingAppSignupUrl } from "@/lib/clipping-app-url";

export default function WorkPage() {
  const signupHref = clippingAppSignupUrl ?? "/contact";

  return (
    <div className="min-h-screen bg-[#f7f5f0] text-[#292b26]">
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden bg-[#315bff] text-white">
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#ff704d] sm:-right-10 sm:-top-32 sm:h-96 sm:w-96" />
          <div className="pointer-events-none absolute bottom-0 right-[22%] h-10 w-10 rotate-12 bg-[#f8db61] sm:h-16 sm:w-16" />
          <div className="relative mx-auto max-w-[1240px] px-5 py-16 sm:py-20 lg:px-8 lg:py-24">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em]">
              <span className="h-2 w-2 rounded-full bg-[#f8db61]" />
              The edit, in motion
            </p>
            <h1 className="mt-7 max-w-4xl text-[clamp(3rem,7vw,5.8rem)] font-semibold leading-[0.96] tracking-[-0.06em]">
              Long-form footage, made for the <span className="font-serif font-normal italic text-[#f8db61]">vertical feed.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8">
              See how a gaming stream, podcast, creator video, or business explainer can be reframed into a focused 9:16 short.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="#examples" className="inline-flex items-center gap-3 rounded-full bg-[#f8db61] px-6 py-4 text-sm font-bold text-[#20243a] shadow-[0_8px_0_rgba(27,39,100,.22)] transition hover:-translate-y-1">
                Explore the examples <ArrowDown size={16} />
              </Link>
              <Link href={signupHref} className="inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-4 text-sm font-semibold text-white transition hover:bg-white/10">
                {clippingAppSignupUrl ? "Create a free account" : "Get in touch"} <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-2 bg-[#f8db61]" />
        </section>
        <ShortFormPreview />
      </main>
      <SiteFooter />
    </div>
  );
}
