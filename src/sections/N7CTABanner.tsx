export default function N7CTABanner() {
  return (
    <section className="bg-[#EEF3F7] py-10 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden bg-[#07141D] border border-white/[0.05] px-10 md:px-16 py-16">
          {/* Glow */}
          <div className="absolute right-0 top-0 w-96 h-96 bg-blue-600/20 blur-[100px] rounded-full pointer-events-none" />
          <div className="absolute left-0 bottom-0 w-64 h-64 bg-blue-800/15 blur-[80px] rounded-full pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-10">
            <div className="max-w-xl">
              <p className="text-[11px] text-blue-400 uppercase tracking-[0.28em] font-semibold mb-4">
                N7
              </p>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-[1.1]">
                Take the full advantage of going paper-less now.
              </h2>
              <p className="text-gray-400 mt-5 text-sm leading-relaxed max-w-md">
                N7 helps your financial institution improve the client experience,
                automate and optimize procedures while reducing operational costs.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
              <button className="border border-white/20 hover:border-white/40 hover:bg-white/5 transition-all duration-200 text-white px-7 py-3.5 rounded-full text-sm font-semibold whitespace-nowrap">
                CONTACT US
              </button>
              <button className="bg-blue-600 hover:bg-blue-500 transition-all duration-200 text-white px-7 py-3.5 rounded-full text-sm font-semibold whitespace-nowrap shadow-lg shadow-blue-900/40">
                REQUEST DEMO
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
