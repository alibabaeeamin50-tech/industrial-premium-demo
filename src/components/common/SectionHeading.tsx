
interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "right" | "center";
  light?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "right",
  light = false,
}: SectionHeadingProps) {
  return (
    <div
      className={`section-heading section-heading--${align} ${
        light ? "section-heading--light" : ""
      }`}
    >
      <span className="section-eyebrow">{eyebrow}</span>

      <h2>{title}</h2>

      {description && <p>{description}</p>}
    </div>
  );
}
