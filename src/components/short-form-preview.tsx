"use client";

import { useRef, useState } from "react";
import { BriefcaseBusiness, Clapperboard, Gamepad2, Mic2 } from "lucide-react";

const demos = [
  {
    id: "gaming",
    label: "Gaming",
    title: "Stream highlight",
    description: "A streamer’s win reaction, reframed around the moment.",
    icon: Gamepad2,
    src: "https://assets.mixkit.co/videos/51612/51612-720.mp4",
    poster: "https://assets.mixkit.co/videos/51612/51612-thumb-720-0.jpg",
    objectPosition: "50% 50%",
    captions: [
      { start: 0, label: "THE WINNING MOMENT", line: "That reaction says it all." },
      { start: 3, label: "KEEP THE ENERGY", line: "The best moments deserve a replay." },
    ],
  },
  {
    id: "podcast",
    label: "Podcasts",
    title: "Podcast conversation",
    description: "A two-person conversation, cropped to keep the active speaker in focus.",
    icon: Mic2,
    src: "https://assets.mixkit.co/videos/2948/2948-720.mp4",
    poster: "https://assets.mixkit.co/videos/2948/2948-thumb-720-0.jpg",
    objectPosition: "94% 50%",
    captions: [
      { start: 0, label: "A MOMENT WORTH SHARING", line: "Make the best point easy to follow." },
      { start: 3, label: "KEEP THE CONVERSATION", line: "One clear idea. No wasted seconds." },
    ],
  },
  {
    id: "creator",
    label: "Creators",
    title: "Creator vlog",
    description: "A direct-to-camera creator moment, centered for a vertical feed.",
    icon: Clapperboard,
    src: "https://assets.mixkit.co/videos/41272/41272-720.mp4",
    poster: "https://assets.mixkit.co/videos/41272/41272-thumb-720-0.jpg",
    objectPosition: "42% 50%",
    captions: [
      { start: 0, label: "A DAY IN THE MAKING", line: "Bring people along for the process." },
      { start: 3, label: "KEEP IT PERSONAL", line: "Small moments make the story." },
    ],
  },
  {
    id: "business",
    label: "Businesses",
    title: "Business profile",
    description: "A professional brand moment, framed around its subject for a vertical feed.",
    icon: BriefcaseBusiness,
    src: "https://assets.mixkit.co/videos/231/231-720.mp4",
    poster: "https://assets.mixkit.co/videos/231/231-thumb-720-0.jpg",
    objectPosition: "74% 50%",
    captions: [
      { start: 0, label: "MAKE YOUR NEXT MOVE", line: "Put the people behind your brand in focus." },
      { start: 3, label: "BUILT FOR WHAT'S NEXT", line: "A strong story starts with a point of view." },
    ],
  },
] as const;

export function ShortFormPreview() {
  const [activeId, setActiveId] = useState<(typeof demos)[number]["id"]>("gaming");
  const [progress, setProgress] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [syncMessage, setSyncMessage] = useState("");
  const sourceVideo = useRef<HTMLVideoElement>(null);
  const portraitVideo = useRef<HTMLVideoElement>(null);
  const demo = demos.find((item) => item.id === activeId) ?? demos[0];
  const Icon = demo.icon;
  const caption = [...demo.captions].reverse().find((item) => elapsed >= item.start) ?? demo.captions[0];

  function syncTime() {
    const source = sourceVideo.current;
    const portrait = portraitVideo.current;
    if (!source || !portrait) return;
    setElapsed(source.currentTime);
    if (source.duration) setProgress(source.currentTime / source.duration);
    if (portrait.readyState >= 2 && Math.abs(source.currentTime - portrait.currentTime) > 0.25) {
      portrait.currentTime = source.currentTime;
    }
  }

  function syncPortrait() {
    const source = sourceVideo.current;
    const portrait = portraitVideo.current;
    if (!source || !portrait || portrait.readyState < 2) return;
    portrait.currentTime = source.currentTime;
    if (!source.paused) {
      portrait.play().catch(() => {
        if (!source.paused) setSyncMessage("Use the source player to continue both previews.");
      });
    }
  }

  function startPreview() {
    const source = sourceVideo.current;
    const portrait = portraitVideo.current;
    if (!source || !portrait) return;
    setSyncMessage("");
    if (portrait.readyState >= 2) portrait.currentTime = source.currentTime;
    portrait.play().catch(() => {
      if (!source.paused) setSyncMessage("Use the source player to continue both previews.");
    });
  }

  function selectDemo(id: (typeof demos)[number]["id"]) {
    setActiveId(id);
    setProgress(0);
    setElapsed(0);
    setSyncMessage("");
  }

  return (
    <section id="examples" className="scroll-mt-24 bg-[#e7ebff]">
      <div className="mx-auto max-w-[1240px] px-5 py-14 sm:py-18 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#315bff]">Four kinds of footage</p>
            <h2 className="mt-3 max-w-3xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">One source. A sharper vertical story.</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-[#555966]">Choose a niche, play or scrub the landscape clip, and see the same moment reframed for a 9:16 feed.</p>
        </div>

        <div className="mb-5 flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Choose a video example">
          {demos.map((item) => {
            const TabIcon = item.icon;
            const selected = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectDemo(item.id)}
                aria-pressed={selected}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-3 text-sm font-bold transition duration-200 hover:-translate-y-0.5 ${
                  selected ? "bg-[#20243a] text-white shadow-md" : "border border-[#d6dcf2] bg-white text-[#51545f] hover:border-[#315bff] hover:text-[#315bff]"
                }`}
              >
                <TabIcon size={16} aria-hidden="true" />
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="grid items-start gap-8 rounded-[28px] border border-[#d6dcf2] bg-white p-4 shadow-[0_24px_70px_-48px_rgba(31,34,48,.45)] sm:p-6 lg:grid-cols-[1fr_auto_.62fr] lg:items-center lg:gap-7 lg:p-8">
          <div className="min-w-0">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[#f8db61] text-[#20243a]"><Icon size={16} /></span>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.1em]">{demo.label}</p>
                  <p className="text-[11px] text-[#70727c]">{demo.title}</p>
                </div>
              </div>
              <span className="rounded-full bg-[#f0f1f5] px-3 py-1.5 text-[10px] font-bold text-[#5b5e69]">16:9 · LANDSCAPE SOURCE</span>
            </div>
            <div className="overflow-hidden rounded-2xl bg-[#1f2230] shadow-lg">
              <video
                key={`${demo.id}-source`}
                ref={sourceVideo}
                className="aspect-video w-full object-cover"
                style={{ objectPosition: demo.objectPosition }}
                controls
                playsInline
                preload="metadata"
                poster={demo.poster}
                onPlay={startPreview}
                onPause={() => portraitVideo.current?.pause()}
                onSeeking={syncTime}
                onTimeUpdate={syncTime}
                onEnded={() => portraitVideo.current?.pause()}
                aria-label={`${demo.label} landscape sample footage`}
              >
                <source src={demo.src} type="video/mp4" />
                Your browser does not support embedded video.
              </video>
            </div>
            <p className="mt-3 flex items-center gap-1.5 text-xs text-[#70727c]">
              Sample footage via <a href="https://mixkit.co/free-stock-video/" target="_blank" rel="noreferrer" className="font-semibold underline decoration-[#b9c9ff] underline-offset-2 hover:text-[#315bff]">Mixkit</a>
              <span aria-hidden="true">·</span> not client work
            </p>
          </div>

          <div className="hidden items-center justify-center lg:flex" aria-hidden="true">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-[#ff704d] text-xl font-bold text-[#20243a]">→</span>
          </div>

          <div className="flex flex-col items-center">
            <div className="mb-3 flex w-full max-w-[290px] items-center justify-between gap-3">
              <span className="text-xs font-bold uppercase tracking-[0.12em]">Edited preview</span>
              <span className="rounded-full bg-[#f8db61] px-3 py-1.5 text-[10px] font-bold text-[#20243a]">9:16 · VERTICAL</span>
            </div>
            <div className="relative aspect-[9/16] w-full max-w-[290px] overflow-hidden rounded-[24px] border-[5px] border-[#20243a] bg-[#20243a] shadow-[0_16px_40px_-20px_rgba(31,34,48,.6)]">
              <video
                key={`${demo.id}-portrait`}
                ref={portraitVideo}
                className="absolute inset-0 h-full w-full object-cover"
                style={{ objectPosition: demo.objectPosition }}
                muted
                playsInline
                preload="metadata"
                poster={demo.poster}
                onCanPlay={syncPortrait}
                aria-label={`${demo.label} sample video cropped to 9 by 16`}
              >
                <source src={demo.src} type="video/mp4" />
                Your browser does not support embedded video.
              </video>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#121727]/25 via-transparent to-[#121727]/50" />
              <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#f8db61] px-2.5 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.1em] text-[#20243a]">Sample edit</span>
                <span className="rounded-full bg-white/90 px-2.5 py-1.5 text-[9px] font-bold text-[#20243a]">9:16</span>
              </div>
              <div className="pointer-events-none absolute inset-x-3 bottom-5 rounded-xl border border-white/15 bg-[#121727]/80 p-3 text-white shadow-lg backdrop-blur-sm sm:inset-x-4 sm:bottom-7 sm:p-4">
                <p className="text-[9px] font-extrabold uppercase tracking-[0.12em] text-[#f8db61]">{caption.label}</p>
                <p className="mt-1.5 text-base font-bold leading-snug sm:text-lg">{caption.line}</p>
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1.5 bg-white/30">
                <div className="h-full origin-left bg-[#f8db61] transition-transform duration-150" style={{ transform: `scaleX(${progress})` }} />
              </div>
            </div>
            <p className="mt-3 w-full max-w-[290px] text-xs leading-5 text-[#70727c]">
              {syncMessage || "Same source moment · niche-specific crop · sample edit copy, not a transcript"}
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {[
            ["01", "Find the hook", "Pick a moment that makes sense on its own."],
            ["02", "Reframe for 9:16", "Keep the speaker or action inside the portrait crop."],
            ["03", "Add the finish", "Use captions and styling that suit the footage."],
          ].map(([number, title, copy]) => (
            <div key={number} className="border-t-2 border-[#315bff] pt-3">
              <span className="text-[10px] font-bold text-[#315bff]">{number}</span>
              <h3 className="mt-2 text-sm font-bold">{title}</h3>
              <p className="mt-1 text-xs leading-5 text-[#70727c]">{copy}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-xs leading-5 text-[#6b6e79]">
          These are editing-style demonstrations using sample stock footage, not finished client edits. On-screen copy is illustrative and is not presented as dialogue or a verified transcript.
        </p>
      </div>
    </section>
  );
}
