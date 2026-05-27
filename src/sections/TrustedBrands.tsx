export default function TrustedBrands() {
  const brands = [
    { name: "SHELLS", style: "font-bold tracking-widest text-xs" },
    { name: "SmartFinder", style: "font-semibold tracking-wide text-sm" },
    { name: "Zoomerr", style: "font-bold italic text-sm" },
    { name: "ArtVenue", style: "font-medium tracking-wider text-xs" },
    { name: "Kontrastr", style: "font-semibold tracking-widest text-xs" },
    { name: "Pitch", style: "font-bold tracking-wide text-sm" },
  ];

  return (
    <section className="bg-[#050D14] pt-4 pb-20">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-[11px] uppercase tracking-[0.25em] text-gray-500 font-medium mb-8">
          Trusted By
        </p>
        <div className="flex flex-wrap items-center gap-x-10 gap-y-4">
          {brands.map((b) => (
            <span
              key={b.name}
              className={`text-gray-500 hover:text-gray-300 transition-colors duration-200 cursor-default select-none ${b.style}`}
            >
              {b.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
