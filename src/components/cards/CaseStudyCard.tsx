type CaseStudyCardProps = {
  category: string;
  title: string;
  excerpt: string;
  tag?: string;
};

export default function CaseStudyCard({ category, title, excerpt, tag }: CaseStudyCardProps) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-black/[0.06] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer">
      {/* Image area */}
      <div className="h-52 bg-gradient-to-br from-blue-500 to-cyan-400 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center opacity-30">
          <div className="grid grid-cols-2 gap-3">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="w-10 h-10 rounded-xl border-2 border-white/60" />
            ))}
          </div>
        </div>
        {tag && (
          <div className="absolute top-4 left-4 bg-black/20 backdrop-blur-sm rounded-full px-3 py-1">
            <span className="text-white text-[10px] uppercase tracking-[0.2em] font-semibold">{tag}</span>
          </div>
        )}
      </div>

      <div className="p-7">
        <p className="text-blue-600 text-[10px] uppercase tracking-[0.25em] font-semibold mb-3">
          {category}
        </p>
        <h3 className="font-display text-lg font-semibold text-[#0D1117] leading-snug mb-4">
          {title}
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed mb-6">{excerpt}</p>
        <button className="text-blue-600 text-xs font-bold tracking-widest uppercase hover:text-blue-500 transition-colors">
          READ MORE →
        </button>
      </div>
    </div>
  );
}
