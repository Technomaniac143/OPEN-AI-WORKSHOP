import SafeEffect from './components/SafeEffect.jsx';
import { useEffect, useState } from 'react';
import ElectricLogo from './components/ElectricLogo.jsx';
import { BeamedNotes, Quaver, useClickNotes } from './components/notes/Notes.jsx';
import { Magnet, Marquee } from './components/type/Type.jsx';
import { useRevealOnScroll, useScrollProgress } from './hooks.js';
import { FESTIVAL, PAGES } from './data.js';
import HomePage from './pages/Home.jsx';
import SchedulePage from './pages/Schedule.jsx';
import TicketsPage from './pages/Tickets.jsx';
import AboutPage from './pages/About.jsx';

// Beamed eighth notes, traced by the Electric Logo effect in the header.
const markSvg = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 64"><g fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"><ellipse cx="13" cy="52" rx="9" ry="6.5" transform="rotate(-22 13 52)"/><ellipse cx="53" cy="46" rx="9" ry="6.5" transform="rotate(-22 53 46)"/><path d="M21 49V13M61 43V7"/></g><path d="M20 10L62 4v9L20 19z" fill="#fff"/></svg>'
)}`;

function Header({ page }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <a className="brand" href="index.html" aria-label="AFTERHOURS home">
        <span className="brand-mark" aria-hidden="true">
          <SafeEffect fallback={<BeamedNotes size={34} tone="pink" motion="none" />}><ElectricLogo src={markSvg} color="#ff2f87" glowColor="#9b5cff" scale={.9} intensity={1.1} glow={.8} thickness={1.1} strands={3} bend={.5} crackle={1.1} arcs={.8} flicker={.35} fill={.08} speed={1.6} cursorIntensity={.5} cursorRadius={50} /></SafeEffect>
        </span>
        <span className="brand-name">AFTERHOURS<small>{FESTIVAL.shortDates}</small></span>
      </a>
      <button className="menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="primary-nav" onClick={() => setOpen((v) => !v)}>
        <span /><span />
      </button>
      <nav className={`site-nav${open ? ' is-open' : ''}`} id="primary-nav" aria-label="Primary">
        {PAGES.map((p, i) => (
          <a key={p.id} href={p.href} aria-current={page === p.id ? 'page' : undefined} style={{ '--i': i }} onClick={() => setOpen(false)}>
            <span className="nav-index">0{i + 1}</span>{p.label}
          </a>
        ))}
        <Magnet className="nav-ticket" href="tickets.html" strength={.25} style={{ '--i': PAGES.length }}>
          Buy tickets <Quaver size={11} tone="ink" motion="none" />
        </Magnet>
      </nav>
      <span className="scroll-progress" aria-hidden="true" />
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <Marquee className="footer-marquee" speed={36}>
        <span className="footer-word">AFTERHOURS</span>
        <BeamedNotes size={64} tone="pink" motion="bounce" />
        <span className="footer-word is-outline">AFTERHOURS</span>
        <Quaver size={40} tone="violet" motion="bounce" />
      </Marquee>
      <div className="footer-grid">
        <div>
          <p className="eyebrow">{FESTIVAL.edition} · {FESTIVAL.dateLabel}</p>
          <p className="footer-lead">{FESTIVAL.tagline}</p>
          <Magnet className="button button-cta" href="tickets.html">Buy tickets <span aria-hidden="true">↗</span></Magnet>
        </div>
        <nav className="footer-links" aria-label="Footer">
          {PAGES.map((p) => <a key={p.id} href={p.href}>{p.label}</a>)}
        </nav>
        <div className="footer-meta">
          <span>{FESTIVAL.venue}</span>
          <span>{FESTIVAL.city}</span>
          <span>Doors {FESTIVAL.hours}</span>
        </div>
      </div>
      <p className="footer-note">Lineup, dates, venue and prices on this site are placeholders until officially announced.</p>
    </footer>
  );
}

const PAGE_COMPONENTS = { home: HomePage, schedule: SchedulePage, tickets: TicketsPage, about: AboutPage };

export default function App({ page }) {
  const Page = PAGE_COMPONENTS[page] || HomePage;
  useClickNotes();
  useScrollProgress();
  useRevealOnScroll(page);
  return (
    <>
      <Header page={page} />
      <main id="main" className={`page page-${page}`}><Page /></main>
      <Footer />
    </>
  );
}
