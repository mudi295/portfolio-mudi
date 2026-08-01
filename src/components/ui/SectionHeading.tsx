import Reveal from "./Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  const alignCls = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <Reveal effect="blur" className={`mb-12 max-w-2xl md:mb-16 ${alignCls}`}>
      <p className="eyebrow mb-3">{eyebrow}</p>
      <h2 className="text-gradient text-3xl font-extrabold tracking-tight md:text-4xl lg:text-[2.6rem]">
        {title}
      </h2>
      {description && <p className="mt-4 text-base leading-relaxed text-ink-soft md:text-lg">{description}</p>}
    </Reveal>
  );
}
