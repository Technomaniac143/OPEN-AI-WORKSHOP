import { useEffect, useRef } from 'react';
import './notes.css';

// The AFTERHOURS visual identity: an eighth note (quaver) and a pair of
// beamed eighth notes, drawn as SVG so every stroke can be animated.
// Each stroke uses pathLength="1" so CSS can "draw" it with dash offsets.

export function Quaver({ size = 48, tone = 'pink', motion = 'draw', className = '', style, title }) {
  return (
    <svg
      className={`note note-quaver tone-${tone} motion-${motion} ${className}`}
      viewBox="0 0 40 64" width={size} height={size * 1.6} style={style}
      role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}
    >
      <ellipse className="note-head" cx="14" cy="52" rx="10" ry="7" transform="rotate(-22 14 52)" />
      <path className="note-stroke note-stem" pathLength="1" d="M23 49V8" />
      <path className="note-stroke note-flag" pathLength="1" d="M23 8c2 10 14 13 11 28-1 4-3 7-5 9" />
    </svg>
  );
}

export function BeamedNotes({ size = 72, tone = 'violet', motion = 'draw', double = false, className = '', style, title }) {
  return (
    <svg
      className={`note note-beamed tone-${tone} motion-${motion} ${className}`}
      viewBox="0 0 72 64" width={size} height={size * 0.89} style={style}
      role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}
    >
      <g className="beamed-left">
        <ellipse className="note-head" cx="13" cy="52" rx="10" ry="7" transform="rotate(-22 13 52)" />
        <path className="note-stroke note-stem" pathLength="1" d="M22 49V12" />
      </g>
      <g className="beamed-right">
        <ellipse className="note-head" cx="53" cy="46" rx="10" ry="7" transform="rotate(-22 53 46)" />
        <path className="note-stroke note-stem" pathLength="1" d="M62 43V6" />
      </g>
      <path className="note-stroke note-beam" pathLength="1" d="M20.5 13.5L63.5 7.5" />
      {double && <path className="note-stroke note-beam note-beam-2" pathLength="1" d="M20.5 23.5L63.5 17.5" />}
    </svg>
  );
}

// Small "now playing" equaliser bars.
export function Equalizer({ bars = 4, className = '' }) {
  return (
    <span className={`equalizer ${className}`} aria-hidden="true">
      {Array.from({ length: bars }, (_, i) => <i key={i} style={{ '--i': i }} />)}
    </span>
  );
}

// Seeded so the layout is the same on every load.
function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// A field of drifting notes that leans away from the pointer.
export function NoteField({ count = 14, seed = 7, className = '' }) {
  const ref = useRef(null);
  const rand = seeded(seed);
  const notes = Array.from({ length: count }, (_, i) => ({
    beamed: i % 3 === 0,
    tone: ['pink', 'violet', 'ink'][i % 3],
    x: rand() * 100,
    y: rand() * 100,
    size: 18 + rand() * 46,
    depth: 0.2 + rand() * 0.8,
    delay: -rand() * 18,
    duration: 14 + rand() * 12,
    rot: -25 + rand() * 50
  }));

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let frame = 0;
    const onMove = (e) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        el.style.setProperty('--px', ((e.clientX / window.innerWidth) - 0.5).toFixed(3));
        el.style.setProperty('--py', ((e.clientY / window.innerHeight) - 0.5).toFixed(3));
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => { window.removeEventListener('pointermove', onMove); cancelAnimationFrame(frame); };
  }, []);

  return (
    <div className={`note-field ${className}`} ref={ref} aria-hidden="true">
      {notes.map((n, i) => (
        <span
          key={i}
          className="field-note"
          style={{ '--x': `${n.x}%`, '--y': `${n.y}%`, '--depth': n.depth, '--delay': `${n.delay}s`, '--dur': `${n.duration}s`, '--rot': `${n.rot}deg` }}
        >
          {n.beamed
            ? <BeamedNotes size={n.size * 1.3} tone={n.tone} motion="none" />
            : <Quaver size={n.size} tone={n.tone} motion="none" />}
        </span>
      ))}
    </div>
  );
}

const quaverMarkup = '<svg viewBox="0 0 40 64" aria-hidden="true"><ellipse cx="14" cy="52" rx="10" ry="7" transform="rotate(-22 14 52)"/><path d="M23 49V8c2 10 14 13 11 28-1 4-3 7-5 9"/></svg>';
const beamedMarkup = '<svg viewBox="0 0 72 64" aria-hidden="true"><ellipse cx="13" cy="52" rx="10" ry="7" transform="rotate(-22 13 52)"/><ellipse cx="53" cy="46" rx="10" ry="7" transform="rotate(-22 53 46)"/><path d="M22 49V12M62 43V6M20.5 13.5L63.5 7.5"/></svg>';

// Every click on the page sends a small burst of notes out of the pointer.
export function useClickNotes() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const layer = document.createElement('div');
    layer.className = 'click-notes';
    layer.setAttribute('aria-hidden', 'true');
    document.body.appendChild(layer);
    const onDown = (e) => {
      if (e.button !== 0 || e.target.closest('input, textarea, select')) return;
      for (let i = 0; i < 6; i += 1) {
        const n = document.createElement('span');
        const angle = (Math.PI * 2 * i) / 6 + Math.random() * 0.6;
        const dist = 46 + Math.random() * 46;
        n.className = `click-note ${i % 2 ? 'is-violet' : ''}`;
        n.innerHTML = i % 3 === 0 ? beamedMarkup : quaverMarkup;
        n.style.left = `${e.clientX}px`;
        n.style.top = `${e.clientY}px`;
        n.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
        n.style.setProperty('--ty', `${Math.sin(angle) * dist - 26}px`);
        n.style.setProperty('--r', `${-40 + Math.random() * 80}deg`);
        n.addEventListener('animationend', () => n.remove());
        layer.appendChild(n);
      }
    };
    window.addEventListener('pointerdown', onDown);
    return () => { window.removeEventListener('pointerdown', onDown); layer.remove(); };
  }, []);
}
