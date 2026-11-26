import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
export function Eyebrow({ children, index }: { children: ReactNode; index?: string }) {
  return (
    <p className="eyebrow">
      {index && <span>{index}</span>}
      {children}
    </p>
  );
}
export function SectionHeading({
  kicker,
  title,
  description,
  index,
}: {
  kicker: string;
  title: ReactNode;
  description?: string;
  index?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <Eyebrow index={index}>{kicker}</Eyebrow>
        <h2>{title}</h2>
      </div>
      {description && <p>{description}</p>}
    </div>
  );
}
export function PageHeader({
  kicker,
  title,
  description,
}: {
  kicker: string;
  title: ReactNode;
  description?: string;
}) {
  return (
    <header className="page-header">
      <Eyebrow>{kicker}</Eyebrow>
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </header>
  );
}
export function NextChapter({
  to,
  title,
  caption = 'THE NEXT CHAPTER',
}: {
  to: string;
  title: string;
  caption?: string;
}) {
  return (
    <Link className="next-chapter" to={to}>
      <div>
        <span className="eyebrow">{caption}</span>
        <strong>{title}</strong>
      </div>
      <ArrowUpRight size={36} strokeWidth={1} />
    </Link>
  );
}
export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="The Swastika Universe home">
      <span className="brand-reactor" aria-hidden="true">
        <i />
      </span>
      <span>
        SWASTIKA<span>THE UNIVERSE</span>
      </span>
    </Link>
  );
}
export function Tags({ items }: { items: string[] }) {
  return (
    <div className="tags">
      {items.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </div>
  );
}
