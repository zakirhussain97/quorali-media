import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#f7f5f0] text-[#292b26]">
      <SiteHeader />
      <main>
        <section className="border-b border-[#e7e2d9] bg-[#efede6]">
          <div className="mx-auto max-w-[1240px] px-5 py-16 sm:py-20 lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#315bff]">About Quorali Media</p>
            <h1 className="mt-4 max-w-4xl font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl">Good editing is careful work.</h1>
          </div>
        </section>
        <section className="mx-auto grid max-w-[1240px] gap-10 px-5 py-16 sm:py-20 lg:grid-cols-[.8fr_1.2fr] lg:px-8">
          <h2 className="max-w-md font-serif text-4xl leading-tight">A small, focused studio for the moments that matter.</h2>
          <div className="space-y-5 text-base leading-7 text-[#62635c]">
            <p>Quorali Media helps creators, streamers, podcasters, entrepreneurs, and teams make more from the footage they already have.</p>
            <p>We look for the human detail, the useful idea, or the moment that makes someone stop scrolling. Then we shape it into a clear, watchable edit.</p>
            <p>Our process is collaborative and straightforward: agree on the direction, make the work, review it together, and deliver it ready to use.</p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
