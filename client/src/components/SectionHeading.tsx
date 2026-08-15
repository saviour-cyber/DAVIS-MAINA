/**
 * Signal Architecture: serial-numbered editorial headings connected by signal rails.
 */
import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  index: string;
  title: string;
  description?: string;
  align?: "left" | "right";
};

export function SectionHeading({ index, title, description, align = "left" }: SectionHeadingProps) {
  return (
    <Reveal className={`section-heading ${align === "right" ? "section-heading-right" : ""}`}>
      <div className="section-rail"><span>{index}</span><i /></div>
      <div>
        <p className="eyebrow">{title}</p>
        {description ? <p className="section-description">{description}</p> : null}
      </div>
    </Reveal>
  );
}
