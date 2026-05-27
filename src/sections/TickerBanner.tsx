export default function TickerBanner() {
  const items = [
    { text: "N7", type: "logo" },
    { text: "Say 👋", type: "text" },
    { text: "to the new way of banking", type: "text" },
    { text: "×", type: "divider" },
    { text: "CB7", type: "logo" },
    { text: "Say 👋", type: "text" },
    { text: "to the future of core banking", type: "text" },
    { text: "×", type: "divider" },
    // duplicate for seamless loop
    { text: "N7", type: "logo" },
    { text: "Say 👋", type: "text" },
    { text: "to the new way of banking", type: "text" },
    { text: "×", type: "divider" },
    { text: "CB7", type: "logo" },
    { text: "Say 👋", type: "text" },
    { text: "to the future of core banking", type: "text" },
    { text: "×", type: "divider" },
  ];

  return (
    <div className="bg-[#050D14] py-0 overflow-hidden border-y border-white/[0.05]">
      <div className="flex items-center animate-ticker whitespace-nowrap gap-0" style={{ width: "max-content" }}>
        {items.map((item, i) => (
          <span key={i} className="inline-flex items-center">
            {item.type === "logo" ? (
              <span className="font-display text-white text-2xl font-bold px-6 py-5">
                {item.text}
              </span>
            ) : item.type === "divider" ? (
              <span className="text-gray-600 text-xl px-4 py-5">×</span>
            ) : (
              <span className="text-gray-400 text-sm font-medium px-4 py-5 tracking-wide">
                {item.text}
              </span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
