interface SectionHeaderProps {
  label?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionHeader({
  label,
  title,
  subtitle,
  centered = true,
  light = false,
}: SectionHeaderProps) {
  return (
    <div className={`mb-14 ${centered ? "text-center" : ""}`}>
      {label && (
        <span
          className={`section-label block mb-3 ${
            light ? "text-[#D4A017]" : "text-[#D4A017]"
          }`}
        >
          {label}
        </span>
      )}
      <h2
        className={`text-4xl md:text-5xl font-bold mb-4 leading-tight ${
          light ? "text-white" : "text-[#2C1A0E]"
        }`}
      >
        {title}
      </h2>
      <div className={`gold-divider ${centered ? "mx-auto" : ""}`} />
      {subtitle && (
        <p
          className={`mt-5 text-lg max-w-2xl leading-relaxed ${
            centered ? "mx-auto" : ""
          } ${light ? "text-white/80" : "text-[#5C3D1E]"}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
