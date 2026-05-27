import BlogCard from "@/components/cards/BlogCard";

const insights = [
  {
    category: "Getting Started",
    title: "How to transition from a traditional to a digital bank",
    author: "David Grohl",
    date: "17/08/24",
  },
  {
    category: "Open Banking",
    title: "How to take full advantage of the traditional banking right of way",
    author: "Sarah Chen",
    date: "12/08/24",
  },
  {
    category: "Technology",
    title: "How to innovate from a collaborative digital bank",
    author: "Marcus Webb",
    date: "05/08/24",
  },
];

export default function InsightsSection() {
  return (
    <section className="bg-[#050D14] text-white py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <div>
            <p className="text-[11px] text-blue-400 uppercase tracking-[0.28em] font-semibold mb-5">
              Insights
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight max-w-lg">
              Get yourself up-to-speed on all the things happening in fintech
            </h2>
          </div>
          <button className="self-start md:self-auto flex-shrink-0 border border-white/20 hover:border-blue-500 hover:bg-blue-600 transition-all duration-200 text-white px-7 py-3.5 rounded-full text-sm font-semibold">
            READ ALL INSIGHTS
          </button>
        </div>

        {/* CARDS */}
        <div className="grid md:grid-cols-3 gap-5">
          {insights.map((insight) => (
            <BlogCard key={insight.title} {...insight} dark />
          ))}
        </div>
      </div>
    </section>
  );
}
