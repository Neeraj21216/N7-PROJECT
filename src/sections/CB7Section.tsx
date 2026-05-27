import Image from "next/image";

const coreFeatures = [
  ["Customer On-Boarding", "CRM Activities"],
  ["Managing deposits and withdrawals", "Configuring New Banking Products"],
  ["Transaction management", "Loan disbursal and Loan management"],
  ["Interest Calculation", "Payments processing"],
];

export default function CB7Section() {
  return (
    <section className="bg-[#050D14] text-white py-28 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* TOP: text + image */}
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* LEFT */}
          <div>
            <p className="text-[11px] text-blue-400 uppercase tracking-[0.28em] font-semibold mb-5">
              CB7
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight">
              A complete cloud-based core banking.
            </h2>
            <p className="text-gray-400 mt-6 leading-relaxed max-w-sm">
              Faster time to market with our cloud-based core banking services.
            </p>
            <div className="flex flex-wrap gap-3 mt-10">
              <button className="bg-blue-600 hover:bg-blue-500 transition-all duration-200 px-7 py-3.5 rounded-full text-sm font-semibold tracking-wide shadow-lg shadow-blue-900/30">
                REQUEST DEMO
              </button>
              <button className="border border-white/20 hover:border-white/40 hover:bg-white/5 transition-all duration-200 px-7 py-3.5 rounded-full text-sm font-semibold text-gray-300 hover:text-white">
                LEARN MORE
              </button>
            </div>
          </div>

          {/* RIGHT: Dashboard screenshot */}
          <div className="relative">
            <div className="absolute -top-10 right-0 w-72 h-72 bg-blue-600/15 rounded-full blur-[100px] pointer-events-none" />
            <div className="relative z-10 rounded-2xl overflow-hidden border border-white/[0.06] shadow-2xl">
              <Image
                src="/images/Mask group.png"
                alt="CB7 Core Banking Dashboard"
                width={640}
                height={440}
                className="w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* BOTTOM: features grid */}
        <div className="mt-24 grid md:grid-cols-2 gap-16 items-start">
          <div>
            <h3 className="font-display text-3xl md:text-4xl font-bold leading-snug tracking-tight">
              Run a more efficient, flexible, and digitally connected core banking system
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-5">
            {coreFeatures.flat().map((feat) => (
              <div key={feat} className="flex items-center gap-2.5 text-gray-300 text-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                {feat}
              </div>
            ))}
          </div>
        </div>

        {/* Second dashboard image below features */}
        <div className="mt-20 relative rounded-2xl overflow-hidden border border-white/[0.05] shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-t from-[#050D14] via-transparent to-transparent z-10 pointer-events-none" />
          <Image
            src="/images/Frame 113.png"
            alt="CB7 Feature View"
            width={1200}
            height={500}
            className="w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
