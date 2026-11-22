import TextReveal from './TextReveal';

 type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  number?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  number,
}: SectionHeadingProps) {
  return (
    <div className={`section-heading section-heading-${align}`}>
      <div className="section-eyebrow">
        {number && <span className="section-number">{number}</span>}
        <span>{eyebrow}</span>
      </div>
      <TextReveal as="h2" text={title} className="section-heading-title" />
      {description && <p>{description}</p>}
    </div>
  );
}
