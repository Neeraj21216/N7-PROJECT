import Image from "next/image";

const leftFeatures = [
  {
    title: "Digital banking out-of-the-box",
    desc: "Products built with focus to deliver ambient user experience across all touchpoints.",
    bullets: ["Personal banking", "Business banking", "Savings accounts", "Card management"],
  },
  {
    title: "Fully compliant",
    desc: "Integrated governance of risk management with regulatory protocols.",
    bullets: ["GDPR compliant", "PSD2 ready", "AML screening", "KYC verification"],
  },
];

const rightFeatures = [
  {
    title: "Adaptive API monetization",
    desc: "Accelerate innovation while reducing operational costs and time-to-market.",
    bullets: ["Open APIs", "Third-party integrations", "Marketplace", "Revenue analytics"],
  },
  {
    title: "Branchless banking",
    desc: "Fully digital transformation capabilities with scalable cloud infrastructure.",
    bullets: ["Remote onboarding", "Video KYC", "Digital signatures", "24/7 support"],
  },
];

function FeatureBlock({ title, desc, bullets }: { title: string; desc: string; bullets: string[] }) {
  return (
    <div className="space-y-3">
      <h3 className="font-display text-xl font-semibold text-[#0D1117] leading-snug">
        {title}
      </h3>
      <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
      <ul className="space-y-1.5 pt-1">
        {bullets.map((b) => (
          <li key={b} className="flex items-center gap-2 text-sm text-gray-600">
            <span className="w-1 h-1 rounded-full bg-blue-500 flex-shrink-0" />
            {b}
          </li>
        ))}
      </ul>
      <button className="text-blue-600 text-xs font-bold tracking-widest uppercase pt-2 hover:text-blue-500 transition-colors">
        LEARN MORE →
      </button>
    </div>
  );
}

export default function N7Section() {
  return (
    <section className="bg-[#EEF3F7] text-[#0D1117] py-28 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* HEADER */}
        <div className="max-w-2xl">
          <p className="text-[11px] text-blue-600 uppercase tracking-[0.28em] font-semibold mb-5">
            N7
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight">
            Digital banking{" "}
            <span className="text-blue-600">out-of-the-box</span>
          </h2>
          <p className="text-gray-500 mt-5 leading-relaxed max-w-lg">
            Intelligent processing capabilities with pre-integrated security and adaptive API monetization
          </p>
          <button className="mt-8 bg-blue-600 hover:bg-blue-700 transition-all duration-200 text-white px-7 py-3.5 rounded-full text-sm font-semibold tracking-wide shadow-lg shadow-blue-200">
            REQUEST DEMO
          </button>
        </div>

        {/* THREE-COLUMN LAYOUT */}
        <div className="mt-20 grid md:grid-cols-3 gap-12 items-start">
          {/* LEFT FEATURES */}
          <div className="space-y-12">
            {leftFeatures.map((f) => (
              <FeatureBlock key={f.title} {...f} />
            ))}
          </div>

          {/* CENTER: phone mockups */}
          <div className="flex flex-col items-center gap-8">
            <div className="relative">
              <div className="absolute inset-0 bg-blue-400/10 rounded-3xl blur-2xl" />
              <Image
                src="/images/iPhone 13 Pro.png"
                alt="N7 Mobile App – Home"
                width={280}
                height={560}
                className="relative z-10 w-full max-w-[260px] drop-shadow-xl"
              />
            </div>
            <div className="relative -mt-4">
              <Image
                src="/images/iPhone 13 Pro (1).png"
                alt="N7 Mobile App – Profile"
                width={280}
                height={560}
                className="relative z-10 w-full max-w-[260px] drop-shadow-xl"
              />
            </div>
            <div className="relative -mt-4">
              <Image
                src="/images/iPhone 13 Pro (2).png"
                alt="N7 Mobile App – Transactions"
                width={280}
                height={560}
                className="relative z-10 w-full max-w-[260px] drop-shadow-xl"
              />
            </div>
          </div>

          {/* RIGHT FEATURES */}
          <div className="space-y-12">
            {rightFeatures.map((f) => (
              <FeatureBlock key={f.title} {...f} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
