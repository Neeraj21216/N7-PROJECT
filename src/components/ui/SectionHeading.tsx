type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  dark?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  dark = true,
}: SectionHeadingProps) {
  return (
    <div className={`${align === "center" ? "text-center mx-auto" : ""} max-w-2xl`}>
      {eyebrow && (
        <p className={`text-[11px] uppercase tracking-[0.28em] font-semibold mb-5 ${dark ? "text-blue-400" : "text-blue-600"}`}>
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight ${
          dark ? "text-white" : "text-[#0D1117]"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-5 text-base leading-relaxed ${dark ? "text-gray-400" : "text-gray-500"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
