import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const services: Record<string,{title:string;eyebrow:string;intro:string;points:string[];approach:string}> = {
  gaming:{title:"Gaming content",eyebrow:"For gaming creators",intro:"Turn streams, match highlights, and gameplay into clips that feel as lively as the people playing.",points:["Best-moment selection","Pacing shaped around gameplay","Captions and sound polish","Vertical and square exports"],approach:"Fast reactions, clear context, and a little room for the moment to land."},
  podcast:{title:"Podcast repurposing",eyebrow:"For podcast teams",intro:"Bring the strongest moments from each conversation into focused clips that can stand on their own.",points:["Moment discovery","Speaker-led framing","Readable caption styling","Platform-ready exports"],approach:"Start with the idea, keep the context, and cut everything that gets in its way."},
  creator:{title:"Creator content",eyebrow:"For creators & personal brands",intro:"Build a repeatable short-form rhythm around your voice, your archive, and the ideas you want to share.",points:["Shorts and Reels editing","Voice-aware pacing","Consistent visual treatment","Repeatable delivery cadence"],approach:"Make the edit feel unmistakably yours, not like it came from a preset."},
  business:{title:"Business content",eyebrow:"For teams & businesses",intro:"Make interviews, product stories, and useful expertise easier to watch and easier to share.",points:["Interview and leadership clips","Product and launch edits","Brand-aware graphics","Clear review process"],approach:"Keep the message useful and the people behind it present."},
};

export function generateStaticParams(){ return Object.keys(services).map(slug=>({slug})); }

export default async function ServicePage({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params;
  const service=services[slug];
  if(!service) notFound();
  return <div className="min-h-screen bg-[#f7f5f0] text-[#292b26]"><SiteHeader/><main>
    <section className="border-b border-[#e7e2d9] bg-[#efede6]"><div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-16 sm:py-20 lg:grid-cols-[1.05fr_.95fr] lg:items-end lg:px-8"><div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#315bff]">{service.eyebrow}</p><h1 className="mt-4 max-w-3xl font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl">{service.title}</h1><p className="mt-6 max-w-xl text-base leading-7 text-[#62635c]">{service.intro}</p><Link href="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#315bff] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#2446d8]">Tell us what you need <ArrowUpRight size={16}/></Link></div><div className="border-l-2 border-[#315bff] py-2 pl-6 sm:ml-auto sm:max-w-sm"><p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#777870]">Our approach</p><p className="mt-3 font-serif text-2xl leading-snug">{service.approach}</p></div></div></section>
    <section className="mx-auto max-w-[1240px] px-5 py-16 sm:py-20 lg:px-8"><div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]"><div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#315bff]">What’s included</p><h2 className="mt-4 max-w-md font-serif text-4xl leading-tight">A considered edit, from the first cut.</h2><p className="mt-4 max-w-md text-sm leading-6 text-[#6c6d66]">We agree on the details up front so the finished work fits your content and your working style.</p></div><div className="grid gap-3 sm:grid-cols-2">{service.points.map((point,i)=><div key={point} className="border-t border-[#ded9cf] py-5"><span className="text-xs text-[#315bff]">0{i+1}</span><p className="mt-4 flex gap-2 text-sm font-semibold"><Check size={16} className="shrink-0 text-[#315bff]"/>{point}</p></div>)}</div></div></section>
    <section className="bg-[#1f2230] text-white"><div className="mx-auto flex max-w-[1240px] flex-col justify-between gap-6 px-5 py-12 sm:flex-row sm:items-center lg:px-8"><div><p className="text-xs uppercase tracking-[0.14em] text-[#f8db61]">Have a project in mind?</p><h2 className="mt-2 font-serif text-3xl">Let’s talk about the edit.</h2></div><Link href="/contact" className="inline-flex items-center gap-2 self-start rounded-full bg-[#f7f5f0] px-5 py-3 text-sm font-semibold text-[#292b26] sm:self-auto">Get in touch <ArrowUpRight size={15}/></Link></div></section>
  </main><SiteFooter/></div>;
}
