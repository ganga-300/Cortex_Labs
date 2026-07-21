interface SectionHeaderProps {
  /** Short uppercase eyebrow label above the heading */
  eyebrow: string;
  /** Main section heading text */
  title: string;
  /** Center-align the header block (e.g. Pricing) */
  centered?: boolean;
  /** Additional classes applied to the wrapper div */
  className?: string;
  /** Theme for the header text color */
  theme?: "light" | "dark";
}

/**
 * Shared section heading pattern: orange eyebrow label + bold H2 title.
 *
 * Used in every content section to guarantee typographic consistency.
 * Accepts an optional `centered` prop for sections that require
 * centre-aligned headers (e.g. Pricing).
 */
export default function SectionHeader({
  eyebrow,
  title,
  centered = false,
  className = "",
  theme = "light",
}: SectionHeaderProps) {
  const base = centered ? "text-center" : "";
  const combined = [base, className].filter(Boolean).join(" ");
  const titleColor = theme === "dark" ? "text-white" : "text-zinc-900";

  return (
    <div className={combined || undefined}>
      <span className="font-condensed font-bold text-xs tracking-[0.3em] text-[#f05a00] uppercase">
        {eyebrow}
      </span>
      <h2 className={`font-condensed font-black text-4xl md:text-5xl lg:text-[56px] ${titleColor} uppercase tracking-tight mt-2 leading-none`}>
        {title}
      </h2>
    </div>
  );
}
