type FeatureCardProps = {
  title: string;
  description: string;
  icon: string;
};

export default function FeatureCard({ title, description, icon }: FeatureCardProps) {
  return (
    <div className="group border border-white/[0.07] rounded-2xl p-7 bg-[#07141D] hover:border-blue-500/40 hover:bg-[#091921] transition-all duration-300 cursor-pointer">
      <div className="w-10 h-10 rounded-xl bg-blue-600/15 border border-blue-500/20 flex items-center justify-center text-blue-400 text-lg mb-7">
        {icon}
      </div>
      <h3 className="font-display text-white text-lg font-semibold leading-snug mb-3">
        {title}
      </h3>
      <p className="text-gray-400 text-sm leading-relaxed mb-6">
        {description}
      </p>
      <button className="text-blue-400 text-xs font-semibold tracking-wider uppercase group-hover:text-blue-300 transition-colors">
        LEARN MORE →
      </button>
    </div>
  );
}
