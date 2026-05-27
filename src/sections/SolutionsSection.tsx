import FeatureCard from "@/components/cards/FeatureCard";

const features = [
  {
    icon: "◈",
    title: "Core Banking CB7",
    description:
      "CB7 helps your financial institution improve the client experience, automate and optimize internal procedures.",
  },
  {
    icon: "◉",
    title: "Digital Banking N7",
    description:
      "N7 brings full capabilities across strategy, engineering and data science to accelerate digital transformation.",
  },
  {
    icon: "◎",
    title: "Open Banking",
    description:
      "Our API banking helps you gain actionable insights and predictive budgeting tools for your customers.",
  },
  {
    icon: "◇",
    title: "Loan Origination System",
    description:
      "Designed to create and deliver disruptive innovation for digital banking and loan management.",
  },
];

export default function SolutionsSection() {
  return (
    <section className="bg-[#050D14] text-white py-28 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-start">
        {/* LEFT */}
        <div>
          <p className="text-[11px] text-blue-400 uppercase tracking-[0.28em] font-semibold mb-5">
            Solutions
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight max-w-sm">
            All of our solutions are tailor-made to your needs
          </h2>
          <button className="mt-10 border border-white/20 hover:border-blue-500 hover:bg-blue-600 text-white transition-all duration-200 px-7 py-3.5 rounded-full text-sm font-semibold tracking-wide">
            REQUEST DEMO
          </button>
        </div>

        {/* RIGHT: 2x2 grid */}
        <div className="grid sm:grid-cols-2 gap-4">
          {features.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </div>
    </section>
  );
}
