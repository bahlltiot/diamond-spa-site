import type { ReactNode } from 'react';

interface Props {
  eyebrow?: string;
  title: ReactNode;
  lead?: string;
  index?: string;
  inverse?: boolean;
  compact?: boolean;
}

export function SectionHeading({ eyebrow, title, lead, index, inverse, compact }: Props) {
  return (
    <header
      className={`section-heading${inverse ? ' section-heading--inverse' : ''}${compact ? ' section-heading--compact' : ''}`}
      data-reveal
    >
      {index && <span className="section-heading__index">{index}</span>}
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="section-heading__title">{title}</h2>
      {lead && <p className="section-heading__lead">{lead}</p>}
    </header>
  );
}
