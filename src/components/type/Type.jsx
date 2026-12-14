import { Children, useEffect, useRef, useState } from 'react';
import { prefersReducedMotion, useInView, useNow } from '../../hooks.js';
import './type.css';

// Letters rise into place one by one when the text scrolls into view.
// `as` keeps semantic headings; screen readers get the plain text.
export function SplitText({ text, as: Tag = 'span', className = '', delay = 0, stagger = 32, by = 'char', hoverBeat = false, id }) {
  const [ref, inView] = useInView({ threshold: 0.3 });
  const lines = text.split('\n');
  let index = 0;
  return (
    <Tag ref={ref} id={id} className={`split-text ${inView ? 'is-in' : ''} ${hoverBeat ? 'hover-beat' : ''} ${className}`} aria-label={text.replace(/\n/g, ' ')}>
      {lines.map((line, li) => (
        <span className="split-line" key={li} aria-hidden="true">
          {(by === 'word' ? line.split(/(\s+)/) : Array.from(line)).map((part, pi) => {
            if (/^\s+$/.test(part)) return <span key={pi} className="split-space"> </span>;
            const i = index++;
            return <span key={pi} className="split-unit" style={{ '--i': i, '--d': `${delay + i * stagger}ms` }}>{part}</span>;
          })}
        </span>
      ))}
    </Tag>
  );
}

// Cycles through words with a vertical slide.
export function RotatingWord({ words, interval = 2200, className = '' }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const id = setInterval(() => setI((v) => (v + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);
  return (
    <span className={`rotating-word ${className}`} aria-live="off">
      <span className="sr-only">{words.join(', ')}</span>
      <span className="rotating-window" aria-hidden="true">
        {words.map((w, wi) => (
          <span key={w} className={`rotating-item ${wi === i ? 'is-current' : ''} ${wi === (i - 1 + words.length) % words.length ? 'is-prev' : ''}`}>{w}</span>
        ))}
      </span>
    </span>
  );
}

const GLYPHS = 'AFTERHOURS♪♫#%&*+=/<>0123456789';

// Text that decodes from random glyphs on hover or when it enters view.
export function ScrambleText({ text, className = '', trigger = 'hover', duration = 600 }) {
  const [shown, setShown] = useState(text);
  const frame = useRef(0);
  const [ref, inView] = useInView({ threshold: 0.6 });

  const run = () => {
    if (prefersReducedMotion()) return;
    cancelAnimationFrame(frame.current);
    const start = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - start) / duration);
      const settled = Math.floor(p * text.length);
      setShown(Array.from(text).map((c, i) => (i < settled || c === ' ' ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join(''));
      if (p < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  };

  useEffect(() => { if (trigger === 'view' && inView) run(); }, [inView]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  return (
    <span ref={ref} className={`scramble ${className}`} aria-label={text} onMouseEnter={trigger === 'hover' ? run : undefined} onFocus={trigger === 'hover' ? run : undefined}>
      <span aria-hidden="true">{shown}</span>
    </span>
  );
}

// An endless horizontal band. Children are repeated to fill the loop.
export function Marquee({ children, speed = 28, reverse = false, className = '', label }) {
  const items = Children.toArray(children);
  const row = (copy) => (
    <div className="marquee-row" aria-hidden={copy ? 'true' : undefined}>
      {items.map((child, i) => <span className="marquee-item" key={i}>{child}</span>)}
    </div>
  );
  return (
    <div className={`marquee ${reverse ? 'is-reverse' : ''} ${className}`} style={{ '--speed': `${speed}s` }} role={label ? 'region' : undefined} aria-label={label}>
      <div className="marquee-track">{row(false)}{row(true)}</div>
    </div>
  );
}

// Each word lights up as the paragraph scrolls through the viewport.
export function ScrollWords({ text, className = '' }) {
  const ref = useRef(null);
  const words = text.split(' ');
  const [lit, setLit] = useState(prefersReducedMotion() ? words.length : 0);
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      setLit(Math.round(p * words.length));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); };
  }, [words.length]);
  return (
    <p ref={ref} className={`scroll-words ${className}`}>
      {words.map((w, i) => <span key={i} className={i < lit ? 'is-lit' : ''}>{w} </span>)}
    </p>
  );
}

// Counts up to a number when it scrolls into view.
export function CountUp({ to, duration = 1400, suffix = '' }) {
  const [ref, inView] = useInView({ threshold: 0.5 });
  const [n, setN] = useState(prefersReducedMotion() ? to : 0);
  useEffect(() => {
    if (!inView || prefersReducedMotion()) return undefined;
    let frame = 0;
    const start = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - start) / duration);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, to, duration]);
  return <span ref={ref} className="count-up">{n}{suffix}</span>;
}

// Days / hours / minutes / seconds until a moment.
export function Countdown({ to, className = '' }) {
  const now = useNow(1000);
  const diff = Math.max(0, new Date(to).getTime() - now);
  const parts = [
    ['Days', Math.floor(diff / 864e5)],
    ['Hrs', Math.floor(diff / 36e5) % 24],
    ['Min', Math.floor(diff / 6e4) % 60],
    ['Sec', Math.floor(diff / 1e3) % 60]
  ];
  const label = diff === 0 ? 'Doors are open' : `${parts[0][1]} days, ${parts[1][1]} hours and ${parts[2][1]} minutes until doors open`;
  return (
    <div className={`countdown ${className}`} role="timer" aria-label={label}>
      {parts.map(([unit, value]) => (
        <div className="countdown-cell" key={unit} aria-hidden="true">
          <span className="countdown-value" key={value}>{String(value).padStart(2, '0')}</span>
          <span className="countdown-unit">{unit}</span>
        </div>
      ))}
    </div>
  );
}

// A link or button that leans toward the pointer.
export function Magnet({ as: Tag = 'a', strength = 0.35, className = '', children, ...props }) {
  const ref = useRef(null);
  const move = (e) => {
    if (prefersReducedMotion()) return;
    const el = ref.current;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${(e.clientX - r.left - r.width / 2) * strength}px`);
    el.style.setProperty('--my', `${(e.clientY - r.top - r.height / 2) * strength}px`);
  };
  const leave = () => {
    ref.current?.style.setProperty('--mx', '0px');
    ref.current?.style.setProperty('--my', '0px');
  };
  return <Tag ref={ref} className={`magnet ${className}`} onPointerMove={move} onPointerLeave={leave} {...props}>{children}</Tag>;
}
