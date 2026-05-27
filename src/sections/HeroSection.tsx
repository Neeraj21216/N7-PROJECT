import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-[#050D14] text-white overflow-hidden pt-28 pb-0">
      {/* Background glows */}
      <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-blue-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute top-10 right-[-10%] w-[600px] h-[600px] rounded-full bg-blue-500/8 blur-[140px] pointer-events-none animate-glow" />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center min-h-[calc(100vh-7rem)]">
        {/* LEFT CONTENT */}
        <div className="animate-fadeInUp">
          <h1
            className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight"
          >
            The new{" "}
            <span className="gradient-text">foundation</span>
            {" "}of modern banking
          </h1>

          <p className="text-gray-400 mt-6 text-base md:text-lg leading-relaxed max-w-md font-light">
            We drive innovation and growth, provide seamless customer experience
            and operational excellence for financial institutions.
          </p>

          <div className="flex flex-wrap gap-3 mt-10">
            <button className="bg-blue-600 hover:bg-blue-500 active:bg-blue-700 transition-all duration-200 px-7 py-3.5 rounded-full text-sm font-semibold tracking-wide shadow-lg shadow-blue-900/40 hover:shadow-blue-600/40">
              REQUEST DEMO
            </button>
            <button className="border border-white/20 hover:border-white/40 hover:bg-white/5 transition-all duration-200 px-7 py-3.5 rounded-full text-sm font-semibold tracking-wide text-gray-300 hover:text-white">
              CONTACT US
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative flex justify-center items-end animate-fadeInUp delay-200">
          {/* Glow behind image */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-80 h-80 rounded-full bg-blue-600/20 blur-[100px]" />
          </div>
          <Image
            src="/images/Frame 114.png"
            alt="N7 Banking Platform Dashboard"
            width={620}
            height={520}
            priority
            className="relative z-10 w-full max-w-[600px] object-contain drop-shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}
