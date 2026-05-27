import CaseStudyCard from "@/components/cards/CaseStudyCard";

const studies = [
  {
    category: "Getting Started",
    title: "How we help brand reach out to more people",
    excerpt: "Our API banking helps you gain actionable insights and improve customer onboarding at scale.",
    tag: "Connect",
  },
  {
    category: "Open Banking",
    title: "How to innovate from a collaborative digital bank",
    excerpt: "Accelerate innovation with pre-integrated security and adaptive API monetization capabilities.",
    tag: "Integrate",
  },
  {
    category: "Technology",
    title: "How to take the full advantage of the digital bank",
    excerpt: "Full digital transformation capabilities with scalable cloud infrastructure and 24/7 support.",
    tag: "Transform",
  },
];

export default function CaseStudiesSection() {
  return (
    <section className="bg-[#EEF3F7] text-[#0D1117] py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <div>
            <p className="text-[11px] text-blue-600 uppercase tracking-[0.28em] font-semibold mb-5">
              Case Studies
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight">
              Our Case Studies
            </h2>
          </div>
          <button className="self-start md:self-auto flex-shrink-0 border border-black/20 hover:border-black hover:bg-black hover:text-white transition-all duration-200 text-[#0D1117] px-7 py-3.5 rounded-full text-sm font-semibold">
            VIEW ALL
          </button>
        </div>

        {/* CARDS */}
        <div className="grid md:grid-cols-3 gap-5">
          {studies.map((s) => (
            <CaseStudyCard key={s.title} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}
