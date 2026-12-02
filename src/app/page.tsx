import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clapperboard,
  Captions,
  Play,
  Scissors,
  ShieldCheck,
  Upload,
  WandSparkles,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ShortFormPreview } from "@/components/short-form-preview";
import { plans } from "@/lib/pricing";
import { clippingAppSignupUrl } from "@/lib/clipping-app-url";

const steps = [
  ["01", "Add a video", "Paste a YouTube, Twitch, or Kick link, or upload a file."],
  ["02", "Find the moments", "Quorali reviews the source and prepares a set of short clips."],
  ["03", "Make them yours", "Review, refine, and export vertical videos for your channels."],
];

const features = [
  { icon: WandSparkles, title: "Moments worth keeping", text: "Get a useful first pass of highlights from a long recording, without scrubbing the whole timeline." },
  { icon: Captions, title: "Captions, already in place", text: "Start with readable, timed captions and a vertical layout, then adjust the details before exporting." },
  { icon: ShieldCheck, title: "Your own workspace", text: "Sign in to keep your videos, clips, and connected accounts private to your account." },
];

const faqs = [
  ["What counts as one video?", "One original link, uploaded file, or stream that you submit counts as one source video. It can produce several short clips."],
  ["Do I need to install editing tools or bring an AI key?", "No. Quorali runs the processing service for you. The public server still needs its own configured AI service and video-processing capacity."],
  ["What is included in Free?", "Three source videos per month, with exports up to 720p and a Quorali watermark. Your allowance renews monthly."],
  ["Can I buy a paid plan now?", "Not yet. The $10, $20, and $30 plans are displayed for planning, but checkout is not enabled and no payment is taken."],
];

export default function Home() {
  const signupHref = clippingAppSignupUrl ?? "/contact";
  const signupLabel = clippingAppSignupUrl ? "Create a free account" : "Get in touch";

  return (
    <div className="min-h-screen bg-[#f7f5f0] text-[#292b26]">
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden bg-[#315bff] text-white">
          <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[#ff704d] sm:h-80 sm:w-80" />
          <div className="pointer-events-none absolute bottom-10 right-[44%] h-10 w-10 rotate-12 bg-[#f8db61] sm:h-14 sm:w-14" />
          <div className="relative mx-auto grid max-w-[1240px] items-center gap-12 px-5 py-16 sm:py-20 lg:grid-cols-[1.05fr_.95fr] lg:gap-16 lg:px-8 lg:py-24">
            <div className="rise-in max-w-[620px]">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em]">
                <span className="h-2 w-2 rounded-full bg-[#f8db61]" /> Long video in. Short clips out.
              </p>
              <h1 className="mt-7 max-w-[650px] text-[clamp(3.2rem,7vw,6.1rem)] font-semibold leading-[0.93] tracking-[-0.06em]">
                Your best moments, <span className="font-serif font-normal italic text-[#f8db61]">ready to share.</span>
              </h1>
              <p className="mt-7 max-w-[540px] text-[17px] leading-8 text-white/85">
                Turn a long video, stream, or podcast into polished vertical clips. Quorali finds the moments, adds captions, and gives you a workspace to review the edits.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href={signupHref} className="inline-flex items-center gap-3 rounded-full bg-[#f8db61] px-6 py-4 text-sm font-bold text-[#20243a] shadow-[0_8px_0_rgba(27,39,100,.22)] transition hover:-translate-y-1 hover:shadow-[0_12px_0_rgba(27,39,100,.18)]">
                  {signupLabel} <ArrowUpRight size={16} />
                </Link>
                <Link href="/work" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-4 text-sm font-semibold text-white transition hover:bg-white/10">
                  <Play size={15} /> Watch the examples
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-semibold text-white/85">
                <span className="text-white/65">Make clips for</span><span>YouTube Shorts</span><span className="text-[#f8db61]">·</span><span>Instagram Reels</span><span className="text-[#f8db61]">·</span><span>TikTok</span>
              </div>
            </div>

            <div className="rise-in relative mx-auto w-full max-w-[520px]" style={{ animationDelay: "120ms" }}>
              <div className="absolute -bottom-4 -left-4 h-20 w-20 bg-[#ff704d] sm:-bottom-5 sm:-left-5 sm:h-28 sm:w-28" />
              <div className="relative rounded-[26px] border border-white/30 bg-[#20243a] p-4 shadow-[0_24px_70px_rgba(23,37,105,.35)] sm:p-6">
                <div className="flex items-center justify-between border-b border-white/15 pb-4">
                  <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#f8db61] text-[#20243a]"><Clapperboard size={20} /></span><div><p className="text-sm font-bold">Your clip workspace</p><p className="text-xs text-white/55">A clear path from source to short</p></div></div>
                  <span className="rounded-full bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white/70">9:16</span>
                </div>
                <div className="mt-5 rounded-2xl bg-[#f7f5f0] p-4 text-[#20243a]">
                  <div className="flex items-center gap-3 rounded-xl border border-[#e4e0d8] bg-white p-3"><span className="grid h-10 w-10 place-items-center rounded-lg bg-[#e7ebff] text-[#315bff]"><Upload size={19} /></span><div className="min-w-0"><p className="text-xs font-bold">Add your source video</p><p className="mt-1 truncate text-[11px] text-[#75766f]">Paste a link or upload a file</p></div><Check className="ml-auto shrink-0 text-[#315bff]" size={17} /></div>
                  <div className="my-4 flex items-center gap-3 px-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#73746d]"><span className="h-px flex-1 bg-[#e4e0d8]" /> moments found <span className="h-px flex-1 bg-[#e4e0d8]" /></div>
                  <div className="grid grid-cols-3 gap-2">
                    {[["01", "The big reveal", "00:42"], ["02", "A strong takeaway", "02:16"], ["03", "The crowd reacts", "05:08"]].map(([n, title, time]) => <div key={n} className="rounded-xl border border-[#e4e0d8] bg-white p-3"><span className="text-[10px] font-extrabold text-[#315bff]">{n} · {time}</span><p className="mt-3 min-h-9 text-xs font-bold leading-4">{title}</p><div className="mt-3 flex items-center gap-1 text-[10px] font-semibold text-[#73746d]"><Scissors size={12} /> vertical clip</div></div>)}
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between gap-3 text-xs"><span className="text-white/60">Review the cuts. Keep the ones you like.</span><span className="inline-flex items-center gap-1.5 rounded-full bg-[#b9ddc9] px-3 py-2 font-bold text-[#20243a]">Ready to edit <ArrowRight size={13} /></span></div>
              </div>
              <span className="absolute -right-2 -top-4 rounded-full bg-[#f8db61] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#20243a] shadow-lg sm:-right-4 sm:-top-5">Made for creators</span>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-2 bg-[#f8db61]" />
        </section>

        <section className="overflow-hidden border-b border-[#e7e2d9] bg-[#ff704d] py-3.5 text-[#20243a]">
          <div className="ticker flex w-max items-center gap-8 whitespace-nowrap text-xs font-extrabold uppercase tracking-[0.16em]"><span>Find the moment</span><span>✳</span><span>Shape the story</span><span>✳</span><span>Share the good part</span><span>✳</span><span>Find the moment</span><span>✳</span><span>Shape the story</span><span>✳</span><span>Share the good part</span><span>✳</span></div>
        </section>

        <section id="features" className="mx-auto max-w-[1240px] px-5 py-20 sm:py-24 lg:px-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#315bff]">Built for the next post</p><h2 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">Less searching. More sharing.</h2></div><p className="max-w-md text-sm leading-6 text-[#6c6d66]">A straightforward clipping workflow that starts with the video you already have.</p></div>
          <div className="mt-10 grid gap-4 md:grid-cols-3 lg:mt-12">{features.map(({ icon: Icon, title, text }, i) => <article key={title} className="rise-in min-h-[230px] border border-[#e2e0d8] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(30,34,48,.35)]"><span className={`grid h-12 w-12 place-items-center rounded-2xl ${i === 0 ? "bg-[#f8db61] text-[#20243a]" : i === 1 ? "bg-[#ff704d] text-[#20243a]" : "bg-[#b9ddc9] text-[#20243a]"}`}><Icon size={22} /></span><h3 className="mt-6 text-lg font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-[#6c6d66]">{text}</p></article>)}</div>
        </section>

        <section id="how-it-works" className="bg-[#1f2230] text-white">
          <div className="mx-auto grid max-w-[1240px] gap-12 px-5 py-20 sm:py-24 lg:grid-cols-[.8fr_1.2fr] lg:px-8">
            <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#f8db61]">How Quorali works</p><h2 className="mt-4 max-w-md text-4xl font-semibold leading-tight sm:text-5xl">Three steps to your next short.</h2><p className="mt-5 max-w-sm text-sm leading-7 text-white/65">Keep control of the final edit. Quorali helps you get from a long recording to a set of clips worth reviewing.</p></div>
            <ol className="divide-y divide-white/15 border-y border-white/15">{steps.map(([number, title, text]) => <li key={number} className="grid gap-2 py-6 sm:grid-cols-[52px_180px_1fr] sm:items-start"><span className="text-xs font-bold text-[#f8db61]">{number}</span><h3 className="font-bold">{title}</h3><p className="text-sm leading-6 text-white/65">{text}</p></li>)}</ol>
          </div>
        </section>

        <ShortFormPreview />

        <section className="border-y border-[#e3dfd6] bg-[#e7ebff]">
          <div className="mx-auto max-w-[1240px] px-5 py-20 sm:py-24 lg:px-8">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#315bff]">Simple monthly limits</p><h2 className="mt-4 text-4xl font-semibold sm:text-5xl">Start free. Grow when ready.</h2></div><p className="max-w-md text-sm leading-6 text-[#62635c]">Plans count source videos, not the number of short clips created from each video.</p></div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{plans.map((plan, i) => <article key={plan.name} className={`flex min-h-[285px] flex-col border p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6 ${i === 1 ? "border-[#315bff] bg-white" : "border-white/80 bg-white/70"}`}><div className="flex items-center justify-between gap-2"><h3 className="text-lg font-bold">{plan.name}</h3>{plan.price === 0 ? <span className="rounded-full bg-[#b9ddc9] px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider">Start here</span> : <span className="rounded-full bg-white px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-[#73746d]">Coming soon</span>}</div><p className="mt-5 text-3xl font-bold">${plan.price}<span className="text-xs font-normal text-[#777870]"> / month</span></p><p className="mt-4 text-sm font-bold">{plan.videos} source videos monthly</p><p className="mt-2 flex-1 text-sm leading-6 text-[#6c6d66]">{plan.description} {plan.price === 0 ? "720p exports include a Quorali watermark." : "1080p exports without a watermark are planned."}</p>{plan.price === 0 ? <Link href={signupHref} className="mt-5 inline-flex items-center justify-between rounded-full bg-[#315bff] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#2446d8]">{clippingAppSignupUrl ? "Create free account" : "Get in touch"} <ArrowUpRight size={15} /></Link> : <span className="mt-5 rounded-full border border-[#cbd0e5] px-4 py-3 text-center text-xs font-bold text-[#74756e]">Checkout not available yet</span>}</article>)}</div>
            <p className="mt-5 text-xs leading-5 text-[#6b6e79]">Paid plans are not on sale yet. No checkout or payment is active.</p>
          </div>
        </section>

        <section id="faq" className="mx-auto max-w-[1240px] px-5 py-20 sm:py-24 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[.7fr_1.3fr]"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#315bff]">Questions</p><h2 className="mt-4 text-4xl font-semibold sm:text-5xl">Good to know.</h2></div><div className="divide-y divide-[#ded9cf] border-y border-[#ded9cf]">{faqs.map(([question, answer]) => <details key={question} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold"><span>{question}</span><ArrowDownRight className="shrink-0 text-[#315bff] transition group-open:rotate-45" size={17} /></summary><p className="mt-3 max-w-2xl text-sm leading-6 text-[#6c6d66]">{answer}</p></details>)}</div></div>
        </section>

        <section className="bg-[#ff704d] text-[#20243a]"><div className="mx-auto flex max-w-[1240px] flex-col justify-between gap-8 px-5 py-14 sm:flex-row sm:items-center lg:px-8"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#20243a]/65">Ready when you are</p><h2 className="mt-2 text-4xl font-semibold sm:text-5xl">Make more of your next video.</h2></div><Link href={signupHref} className="inline-flex items-center gap-3 self-start rounded-full bg-[#20243a] px-6 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#315bff] sm:self-auto">{signupLabel} <ArrowUpRight size={16} /></Link></div></section>
      </main>
      <SiteFooter />
    </div>
  );
}
