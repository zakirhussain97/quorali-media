import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Check, Clapperboard, Gamepad2, Mic2, BriefcaseBusiness, Play } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { plans } from "@/lib/pricing";

const services = [
  { number: "01", icon: Gamepad2, title: "Gaming", text: "Stream highlights, match moments, and creator-led gaming content.", href: "/gaming", color: "bg-[#f8db61]" },
  { number: "02", icon: Mic2, title: "Podcasts", text: "Strong ideas and memorable moments, shaped into focused clips.", href: "/podcast", color: "bg-[#ff704d]" },
  { number: "03", icon: Clapperboard, title: "Creators", text: "A reliable edit and publishing rhythm built around your voice.", href: "/creator", color: "bg-[#b9ddc9]" },
  { number: "04", icon: BriefcaseBusiness, title: "Businesses", text: "Clear, well-paced video that puts your people and ideas forward.", href: "/business", color: "bg-[#b9c9ff]" },
];

const faqs = [
  ["What do you edit?", "We turn long-form recordings, streams, interviews, and original footage into polished short-form videos."],
  ["Which platforms do you support?", "We prepare vertical and square edits for TikTok, YouTube Shorts, Instagram Reels, LinkedIn, and other channels."],
  ["Can we start with a small project?", "Yes. A focused pilot is a good way to agree on the style, feedback process, and production pace before scaling up."],
  ["How do revisions work?", "We agree on revision rounds and feedback timelines at the start of each project, then keep notes organized in one place."],
  ["Can I provide my own footage?", "Absolutely. You can share your existing recordings and brand assets using an agreed file-transfer method."],
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f7f5f0] text-[#292b26]">
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden bg-[#315bff] text-white">
          <div className="relative mx-auto grid max-w-[1240px] items-center gap-12 px-5 py-14 sm:py-20 lg:grid-cols-[1.05fr_.95fr] lg:gap-16 lg:px-8 lg:py-24">
            <div className="rise-in max-w-[620px]">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-white"><span className="h-2 w-2 rounded-full bg-[#f8db61]"/>Long-form in · short-form out</p>
              <h1 className="mt-7 max-w-[650px] text-[clamp(3.2rem,7vw,6.1rem)] font-semibold leading-[0.93] tracking-[-0.06em]">Turn long videos into <span className="font-serif font-normal italic text-[#f8db61]">shorts worth sharing.</span></h1>
              <p className="mt-7 max-w-[540px] text-[17px] leading-8 text-white/85">We find the strongest moments in streams, podcasts, and videos, then shape them into polished, ready-to-post 9:16 clips for YouTube Shorts, Instagram Reels, and TikTok. Give your content more chances to reach new viewers.</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href="/contact" className="inline-flex items-center gap-3 rounded-full bg-[#f8db61] px-6 py-4 text-sm font-bold text-[#20243a] shadow-[0_8px_0_rgba(27,39,100,.22)] transition hover:-translate-y-1 hover:shadow-[0_12px_0_rgba(27,39,100,.18)]">Get clips from my video <ArrowUpRight size={16}/></Link>
                <Link href="/work" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-4 text-sm font-semibold text-white transition hover:bg-white/10"><Play size={15}/>See the 9:16 demos</Link>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-semibold text-white/85"><span className="text-white/65">Edited for</span><span>YouTube Shorts</span><span aria-hidden="true" className="text-[#f8db61]">·</span><span>Instagram Reels</span><span aria-hidden="true" className="text-[#f8db61]">·</span><span>TikTok</span></div>
            </div>
            <div className="rise-in relative mx-auto w-full max-w-[570px]" style={{animationDelay:"120ms"}}>
              <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#ff704d] sm:-right-12 sm:-top-12 sm:h-48 sm:w-48"/>
              <div className="pointer-events-none absolute -bottom-4 right-12 h-16 w-16 rotate-12 bg-[#f8db61] sm:bottom-0 sm:right-20 sm:h-24 sm:w-24"/>
              <div className="absolute -bottom-4 -left-4 h-24 w-24 bg-[#ff704d] sm:-bottom-5 sm:-left-5 sm:h-32 sm:w-32"/>
              <div className="absolute -right-3 -top-3 z-10 rounded-full bg-[#f8db61] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#20243a] shadow-lg sm:-right-5 sm:-top-5">16:9 source → 9:16 clip</div>
              <div className="relative overflow-hidden border-[7px] border-white bg-[#20243a] shadow-[0_24px_70px_rgba(23,37,105,.3)]">
                <video className="aspect-video w-full object-cover" controls playsInline preload="metadata" poster="https://assets.mixkit.co/videos/51612/51612-thumb-720-0.jpg" aria-label="Gaming creator sample footage, source for a vertical short-form edit">
                  <source src="https://assets.mixkit.co/videos/51612/51612-720.mp4" type="video/mp4"/>
                  Your browser does not support embedded video.
                </video>
              </div>
              <div className="relative mt-3 flex flex-wrap justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.08em] text-white/80"><span>Gaming sample · not client work</span><a href="https://mixkit.co/free-stock-video/a-gamer-celebrating-a-win-51612/" target="_blank" rel="noreferrer" className="underline decoration-white/50 underline-offset-2 hover:text-[#f8db61]">Footage via Mixkit</a></div>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-2 bg-[#f8db61]"/>
        </section>

        <section className="overflow-hidden border-b border-[#e7e2d9] bg-[#ff704d] py-3.5 text-[#20243a]">
          <div className="ticker flex w-max items-center gap-8 whitespace-nowrap text-xs font-extrabold uppercase tracking-[0.16em]"><span>Find the moment</span><span>✳</span><span>Cut the noise</span><span>✳</span><span>Keep the story</span><span>✳</span><span>Find the moment</span><span>✳</span><span>Cut the noise</span><span>✳</span><span>Keep the story</span><span>✳</span></div>
        </section>

        <section className="border-b border-[#e7e2d9] bg-white">
          <div className="mx-auto grid max-w-[1240px] gap-0 px-5 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">{[["Good judgment","A real editor behind every cut."],["A consistent style","Edits that feel like your brand."],["Clear communication","Feedback and timelines, upfront."],["Careful delivery","Final checks before every handoff."]].map(([title,copy],i)=><div key={title} className={`py-7 sm:px-5 lg:px-7 ${i>0?"border-t border-[#e7e2d9] sm:border-l sm:border-t-0":""}`}><p className="text-sm font-bold">{title}</p><p className="mt-2 text-sm text-[#73746d]">{copy}</p></div>)}</div>
        </section>

        <section id="services" className="mx-auto max-w-[1240px] px-5 py-20 sm:py-24 lg:px-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#315bff]">What we make</p><h2 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">Good editing starts with knowing the audience.</h2></div><Link href="/industries" className="inline-flex items-center gap-2 pb-1 text-sm font-bold text-[#30333e] underline decoration-[#b9c9ff] underline-offset-4">Browse industries <ArrowUpRight size={15}/></Link></div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
            {services.map(({number,icon:Icon,title,text,href,color},i)=><Link key={title} href={href} style={{animationDelay:`${i*80}ms`}} className="rise-in group min-h-[280px] border border-[#e2e0d8] bg-white p-5 transition duration-300 hover:-translate-y-2 hover:border-transparent hover:shadow-[0_18px_40px_-24px_rgba(30,34,48,.35)] sm:p-6"><div className={`flex h-[118px] items-center justify-between p-5 ${color}`}><span className="self-start text-xs font-bold">{number}</span><Icon size={34} strokeWidth={1.6} className="transition duration-300 group-hover:rotate-[-8deg] group-hover:scale-110"/></div><h3 className="mt-6 text-xl font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-[#6c6d66]">{text}</p><span className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-[#315bff]">Explore <ArrowUpRight size={14}/></span></Link>)}
          </div>
        </section>

        <section className="bg-[#1f2230] text-white">
          <div className="mx-auto grid max-w-[1240px] gap-12 px-5 py-20 sm:py-24 lg:grid-cols-[.8fr_1.2fr] lg:px-8">
            <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#f8db61]">A straightforward process</p><h2 className="mt-4 max-w-md text-4xl font-semibold leading-tight sm:text-5xl">From the first brief to final export.</h2><p className="mt-5 max-w-sm text-sm leading-7 text-white/65">No mystery handoffs. You know what we need, what we’re making, and when it’s coming back.</p></div>
            <ol className="divide-y divide-white/15 border-y border-white/15">{[["01","Listen","Your goals, audience, references, and what you want to avoid."],["02","Shape","We agree on a clear creative direction and deliverable list."],["03","Edit","Our editors turn the selected footage into polished short-form cuts."],["04","Review & deliver","You share feedback, we make the agreed revisions, and prepare final files."]].map(([n,title,copy])=><li key={n} className="grid gap-2 py-5 sm:grid-cols-[50px_160px_1fr] sm:items-start"><span className="text-xs font-bold text-[#f8db61]">{n}</span><h3 className="font-bold">{title}</h3><p className="text-sm leading-6 text-white/65">{copy}</p></li>)}</ol>
          </div>
        </section>

        <section className="mx-auto max-w-[1240px] px-5 py-20 sm:py-24 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#315bff]">A better working relationship</p><h2 className="mt-4 max-w-md text-4xl font-semibold leading-tight sm:text-5xl">Good work, without the guesswork.</h2></div><div className="grid gap-7 sm:grid-cols-2">{[["One team, start to finish","The people shaping your edit stay close to the project."],["Your voice stays yours","We use your references and feedback to find the right tone."],["Thoughtful, not templated","Pacing, captions, and graphics are chosen for each piece."],["Room to grow","Start with a pilot, then settle into a cadence that fits."]].map(([title,copy],i)=><div key={title} className={`border-t-2 ${i%2===0?"border-[#315bff]":"border-[#ff704d]"} pt-4`}><Check size={17} className="text-[#315bff]"/><h3 className="mt-4 text-sm font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-[#6c6d66]">{copy}</p></div>)}</div></div>
        </section>

        <section className="border-y border-[#e3dfd6] bg-[#e7ebff]">
          <div className="mx-auto max-w-[1240px] px-5 py-20 sm:py-24 lg:px-8"><div className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#315bff]">Starting points</p><h2 className="mt-4 text-4xl font-semibold sm:text-5xl">Start small. Share more.</h2></div><p className="max-w-md text-sm leading-6 text-[#62635c]">Simple monthly plans for turning long videos into ready-to-post short clips.</p></div><div className="mt-10 grid gap-4 md:grid-cols-3">{plans.map((plan,i)=><article key={plan.name} className={`border p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-7 ${i===1?"border-[#315bff] bg-white":"border-white/80 bg-white/60"}`}><div className="flex items-center justify-between"><h3 className="text-xl font-bold">{plan.name}</h3>{i===1&&<span className="rounded-full bg-[#f8db61] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.1em]">Popular</span>}</div><p className="mt-5 text-4xl font-bold">${plan.price}<span className="text-sm font-normal text-[#777870]"> / month</span></p><p className="mt-4 text-sm font-bold">{plan.description}</p><p className="mt-2 min-h-12 text-sm leading-6 text-[#6c6d66]">{plan.clips} short-form clips per month · delivered in vertical format and ready to post.</p><Link href="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#315bff]">Ask about this package <ArrowUpRight size={15}/></Link></article>)}</div></div>
        </section>

        <section className="mx-auto max-w-[1240px] px-5 py-20 sm:py-24 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[.7fr_1.3fr]"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#315bff]">Questions</p><h2 className="mt-4 text-4xl font-semibold sm:text-5xl">A few useful details.</h2></div><div className="divide-y divide-[#ded9cf] border-y border-[#ded9cf]">{faqs.map(([question,answer])=><details key={question} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold"><span>{question}</span><ArrowDownRight className="shrink-0 text-[#315bff] transition group-open:rotate-45" size={17}/></summary><p className="mt-3 max-w-2xl text-sm leading-6 text-[#6c6d66]">{answer}</p></details>)}</div></div>
        </section>

        <section className="bg-[#ff704d] text-[#20243a]"><div className="mx-auto flex max-w-[1240px] flex-col justify-between gap-8 px-5 py-14 sm:flex-row sm:items-center lg:px-8"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#20243a]/65">Have footage ready?</p><h2 className="mt-2 text-4xl font-semibold sm:text-5xl">Let’s make something of it.</h2></div><Link href="/contact" className="inline-flex items-center gap-3 self-start rounded-full bg-[#20243a] px-6 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#315bff] sm:self-auto">Start a conversation <ArrowUpRight size={16}/></Link></div></section>
      </main>
      <SiteFooter />
    </div>
  );
}
