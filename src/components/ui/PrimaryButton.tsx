type PrimaryButtonProps = {
  children: React.ReactNode;
  variant?: "solid" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
};

export default function PrimaryButton({
  children,
  variant = "solid",
  size = "md",
  className = "",
  onClick,
}: PrimaryButtonProps) {
  const base = "font-semibold tracking-wide rounded-full transition-all duration-200 inline-flex items-center justify-center";

  const sizes = {
    sm: "px-5 py-2 text-xs",
    md: "px-7 py-3.5 text-sm",
    lg: "px-9 py-4 text-base",
  };

  const variants = {
    solid: "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/30 hover:shadow-blue-600/30",
    outline: "border border-white/20 hover:border-blue-500 text-white hover:bg-blue-600/10",
    ghost: "text-blue-400 hover:text-blue-300 hover:bg-blue-600/10",
  };

  return (
    <button
      onClick={onClick}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
