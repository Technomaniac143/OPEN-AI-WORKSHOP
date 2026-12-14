import { SplitText } from './type/Type.jsx';

export default function PageHero({ label, title, subline, index, children }) {
  return (
    <section className="page-hero">
      {children}
      <div className="page-hero-content">
        <p className="eyebrow"><span className="live-dot" />{label}</p>
        <SplitText as="h1" className="page-title" text={title} hoverBeat />
        <div className="page-hero-bottom">
          <p>{subline}</p>
          <span className="page-index">{index} / 04</span>
        </div>
      </div>
    </section>
  );
}
