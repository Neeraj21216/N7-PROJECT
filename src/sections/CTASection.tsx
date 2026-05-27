export default function CTASection() {
  return (
    <section className="bg-[#050D14] py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden bg-[#07141D] border border-white/[0.06] px-10 md:px-20 py-24 text-center">
          {/* Glows */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-40 bg-blue-600/15 blur-[80px] rounded-full pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-800/10 blur-[100px] rounded-full pointer-events-none" />

          <div className="relative z-10">
            <p className="text-[11px] text-blue-400 uppercase tracking-[0.28em] font-semibold mb-6">
              N7
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.08] tracking-tight max-w-3xl mx-auto">
              Take the full advantage of going paper-less now.
            </h2>
            <p className="text-gray-400 mt-8 text-base leading-relaxed max-w-2xl mx-auto">
              N7 helps your financial institution improve the client experience, automate and
              optimize procedures while significantly reducing operational overhead.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
              <button className="border border-white/20 hover:border-white/40 hover:bg-white/5 transition-all duration-200 text-white px-8 py-4 rounded-full text-sm font-semibold">
                CONTACT US
              </button>
              <button className="bg-blue-600 hover:bg-blue-500 transition-all duration-200 text-white px-8 py-4 rounded-full text-sm font-semibold shadow-lg shadow-blue-900/40">
                REQUEST DEMO
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
