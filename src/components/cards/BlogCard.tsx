type BlogCardProps = {
  category: string;
  title: string;
  author: string;
  date: string;
  imageSrc?: string;
  dark?: boolean;
};

export default function BlogCard({ category, title, author, date, dark = false }: BlogCardProps) {
  return (
    <div
      className={`group rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 cursor-pointer
        ${dark
          ? "bg-[#07141D] border border-white/[0.07] hover:border-blue-500/30"
          : "bg-white border border-black/[0.06] shadow-sm hover:shadow-lg"
        }
      `}
    >
      {/* Image placeholder with gradient */}
      <div className="h-52 bg-gradient-to-br from-blue-600/80 to-cyan-500/80 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 rounded-full border-2 border-white/30 flex items-center justify-center">
            <span className="text-white/60 text-2xl">✦</span>
          </div>
        </div>
        {/* Corner label */}
        <div className="absolute top-4 left-4 bg-black/30 backdrop-blur-sm rounded-full px-3 py-1">
          <span className="text-white/80 text-[10px] uppercase tracking-[0.2em] font-semibold">
            {category}
          </span>
        </div>
      </div>

      <div className="p-7">
        <h3
          className={`font-display text-lg font-semibold leading-snug mb-4 ${
            dark ? "text-white" : "text-[#0D1117]"
          }`}
        >
          {title}
        </h3>

        <div className={`flex items-center justify-between text-xs mb-5 ${dark ? "text-gray-500" : "text-gray-400"}`}>
          <span>{author}</span>
          <span>{date}</span>
        </div>

        <button className="text-blue-500 hover:text-blue-400 text-xs font-bold tracking-widest uppercase transition-colors">
          READ MORE →
        </button>
      </div>
    </div>
  );
}
