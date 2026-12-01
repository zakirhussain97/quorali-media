import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness, Clapperboard, Gamepad2, Mic2 } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const industries = [
  { title: "Gaming creators", href: "/gaming", icon: Gamepad2, description: "Stream highlights, gameplay moments, and creator-led gaming clips.", color: "bg-[#f8db61]" },
  { title: "Podcasts", href: "/podcast", icon: Mic2, description: "Guest conversations and strong ideas edited into focused clips.", color: "bg-[#ff704d]" },
  { title: "Creators & personal brands", href: "/creator", icon: Clapperboard, description: "A distinct, dependable content rhythm built around your voice.", color: "bg-[#b9ddc9]" },
  { title: "Businesses", href: "/business", icon: BriefcaseBusiness, description: "Thought leadership, interviews, and product stories with a human point of view.", color: "bg-[#b9c9ff]" },
];

export default function IndustriesPage() {
  return (
    <div className="min-h-screen bg-[#f7f5f0] text-[#292b26]">
      <SiteHeader />
      <main>
        <section className="border-b border-[#e7e2d9] bg-[#efede6]">
          <div className="mx-auto max-w-[1240px] px-5 py-16 sm:py-20 lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#315bff]">Who we work with</p>
            <h1 className="mt-4 max-w-3xl font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl">Different audiences. Thoughtful edits.</h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-[#62635c]">Every category has its own rhythm. We shape the edit around the people watching and the person speaking.</p>
          </div>
        </section>
        <section className="mx-auto max-w-[1240px] px-5 py-12 sm:py-16 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2">
            {industries.map(({title,href,icon:Icon,description,color},i)=><Link key={href} href={href} className="group border border-[#e0dcd2] bg-white p-3 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-4"><div className={`${color} min-h-[240px] p-6 sm:p-8`}><div className="flex items-center justify-between"><span className="text-xs font-bold">0{i+1}</span><Icon size={24} strokeWidth={1.5} className="transition group-hover:rotate-[-8deg] group-hover:scale-110"/></div><div className="mt-12 flex items-end justify-between gap-5"><div><h2 className="font-serif text-2xl sm:text-3xl">{title}</h2><p className="mt-3 max-w-md text-sm leading-6 text-[#363832]">{description}</p></div><ArrowUpRight size={19} className="mb-1 shrink-0"/></div></div></Link>)}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
