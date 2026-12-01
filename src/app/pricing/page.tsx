import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { plans } from "@/lib/pricing";

export default function PricingPage() {
  return <div className="min-h-screen bg-[#f7f5f0] text-[#292b26]"><SiteHeader/><main>
    <section className="border-b border-[#e7e2d9] bg-[#efede6]"><div className="mx-auto max-w-[1240px] px-5 py-16 sm:py-20 lg:px-8"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#315bff]">Pricing</p><h1 className="mt-4 max-w-3xl font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl">A clear place to start.</h1><p className="mt-6 max-w-2xl text-base leading-7 text-[#62635c]">Affordable monthly USD plans for turning your long videos into post-ready short-form clips. We’ll confirm the details before work begins.</p></div></section>
    <section className="mx-auto grid max-w-[1240px] gap-4 px-5 py-12 sm:py-16 md:grid-cols-3 lg:px-8">{plans.map((plan,i)=><article key={plan.name} className={`border p-6 sm:p-8 ${i===1?"border-[#315bff] bg-[#ffffff]":"border-[#e0dcd2] bg-transparent"}`}><div className="flex items-center justify-between"><h2 className="font-serif text-2xl">{plan.name}</h2>{i===1&&<span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#315bff]">Popular</span>}</div><p className="mt-6 text-4xl font-semibold">${plan.price}<span className="text-sm font-normal text-[#777870]"> / month</span></p><p className="mt-5 text-sm font-medium">{plan.description}</p><p className="mt-2 min-h-12 text-sm leading-6 text-[#6c6d66]">{plan.clips} short-form clips each month, ready to post in vertical format.</p><Link href="/contact" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#315bff] px-5 py-3 text-sm font-semibold text-white hover:bg-[#2446d8]">Discuss this package <ArrowUpRight size={15}/></Link></article>)}</section>
  </main><SiteFooter/></div>;
}
