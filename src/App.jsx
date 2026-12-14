import { useEffect, useState } from 'react';
import CrystalizedBall from './components/CrystalizedBall.jsx';
import ElectricLogo from './components/ElectricLogo.jsx';
import Strands from './components/Strands.jsx';
import PlasmaWave from './components/PlasmaWave.jsx';
import SoftAurora from './components/SoftAurora.jsx';

const pages = [
  ['home', 'Home', 'index.html'],
  ['schedule', 'Schedule', 'schedule.html'],
  ['tickets', 'Tickets', 'tickets.html'],
  ['about', 'About', 'about.html']
];

const markSvg = `data:image/svg+xml;charset=utf-8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M33 9v32a9 9 0 1 1-5-8V18l24-7v30a9 9 0 1 1-5-8V16L33 20" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="square" stroke-linejoin="miter"/></svg>')}`;

function Header({ page }) {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <a className="brand" href="index.html" aria-label="AFTERHOURS home">
      <span className="brand-mark" aria-hidden="true"><ElectricLogo src={markSvg} color="#ff6ba8" glowColor="#a35cff" scale={.86} intensity={1.2} glow={.8} thickness={1.2} strands={3} bend={.52} crackle={1.25} arcs={.9} flicker={.4} fill={.05} speed={1.8} cursorIntensity={.5} cursorRadius={50} /></span>
      <span className="brand-name">AFTERHOURS<small>AN IMMERSIVE NIGHT FESTIVAL</small></span>
    </a>
    <button className="menu-toggle" type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="primary-nav" onClick={() => setOpen(value => !value)}>{open ? '×' : '≡'}</button>
    <nav className={`site-nav${open ? ' is-open' : ''}`} id="primary-nav" aria-label="Primary navigation">
      {pages.map(([id, name, href]) => <a key={id} href={href} aria-current={page === id ? 'page' : undefined} onClick={() => setOpen(false)}>{name}</a>)}
      <a className="nav-ticket" href="tickets.html">Get tickets <span aria-hidden="true">↗</span></a>
    </nav>
  </header>;
}

function Footer() {
  return <footer className="site-footer"><a href="index.html" className="footer-brand">AFTER<span>HOURS</span> ♫</a><nav className="footer-links" aria-label="Footer navigation">{pages.map(([, name, href]) => <a key={name} href={href}>{name}</a>)}</nav><div className="footer-meta">AN IMMERSIVE NIGHT MUSIC FESTIVAL<br />DATE &amp; LOCATION TO BE ANNOUNCED</div></footer>;
}

function Eyebrow({ children }) { return <p className="eyebrow">{children}</p>; }
function PageHero({ label, title, subline, index, atmosphere = false }) {
  return <section className={`page-hero${atmosphere ? ' page-hero-atmosphere' : ''}`}>
    {atmosphere && <SoftAurora className="page-aurora" color1="#a35cff" color2="#ff2f87" brightness={.55} scale={1.6} noiseAmplitude={.62} bandHeight={.52} bandSpread={1.15} enableMouseInteraction mouseInfluence={.16} opacity={.36} />}
    <div className="page-hero-content"><Eyebrow><span className="live-dot" /> {label}</Eyebrow><h1 className="page-title">{title}</h1><div className="page-hero-bottom"><p>{subline}</p><span className="page-index">{index} / 04</span></div></div>
  </section>;
}

const featuredArtists = [
  { n: '01', kind: 'HEADLINER / TBA', art: 'art-one', mark: '♫', stamp: <>SOUND<br />IN MOTION</> },
  { n: '02', kind: 'LIVE ACT / TBA', art: 'art-two', mark: '♪', stamp: <>AFTER<br />IMAGE</> },
  { n: '03', kind: 'DJ SET / TBA', art: 'art-three', mark: '♫', stamp: <>LOW<br />LIGHT</> }
];

function ArtistCard({ artist, wide = false }) {
  return <article className={`artist-card reveal${wide ? ' artist-wide' : ''}`}><div className={`artist-image ${artist.art}`}><span className="artist-symbol" aria-hidden="true">{artist.mark}</span><span className="artist-number">{artist.n}</span><span className="artist-stamp">{artist.stamp}</span></div><div className="artist-info"><span className="status-tag">LINEUP ANNOUNCEMENT PENDING</span><h3>Artist name<br /><em>to be announced</em></h3><span className="artist-type">{artist.kind}</span></div></article>;
}

function HomePage() {
  return <>
    <section className="hero hero-home" aria-labelledby="hero-title">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-copy">
        <Eyebrow><span className="live-dot" /> AN IMMERSIVE NIGHT MUSIC FESTIVAL</Eyebrow>
        <h1 id="hero-title" className="hero-title reveal">AFTER<span className="title-break">HOURS<span className="pink-dot">.</span></span></h1>
        <p className="hero-deck reveal">The city fades.<br />The frequency takes over.</p>
        <div className="hero-actions reveal"><a className="button button-pink" href="tickets.html">Get tickets <span aria-hidden="true">↗</span></a><a className="text-link" href="schedule.html">Explore the schedule <span aria-hidden="true">↓</span></a></div>
        <div className="hero-meta reveal"><div><span className="meta-label">WHEN</span><strong>Date to be announced</strong></div><div><span className="meta-label">WHERE</span><strong>Location to be announced</strong></div></div>
      </div>
      <div className="hero-art" aria-label="Interactive crystalline sound sculpture" role="img">
        <div className="art-topline"><span>FREQ. 001</span><span>NO SLEEP / ALL SIGNAL</span></div>
        <div className="crystal-ball-wrap"><CrystalizedBall preset="plasma" color="#e94b90" theme="dark" size={.7} strands={3} crackle={.52} flares={.36} glow={.66} sparks={.34} particleCount={3200} fill={.44} motion="rise" particleShape="square" depth={.48} sway={.38} twinkle={.3} haze={.4} speed={.48} dustSpeed={.42} interactive hoverStrength={.58} intro /></div>
        <span className="orbit-note note-a" aria-hidden="true">♫</span><span className="orbit-note note-b" aria-hidden="true">♪</span><span className="orbit-note note-c" aria-hidden="true">♫</span>
        <div className="art-caption"><span>AFTER DARK<br />WE BECOME SOUND</span><span className="caption-index">AH—001</span></div>
      </div>
      <div className="hero-side-label" aria-hidden="true">MOVE THROUGH THE NIGHT · MOVE THROUGH THE NIGHT ·</div><div className="hero-bottom"><span>SCROLL TO FEEL IT</span><span className="scroll-line" /><span>01 — 04</span></div>
    </section>
    <div className="ticker" aria-label="Festival motto"><div className="ticker-track" aria-hidden="true"><span>NO SLEEP</span><b>♫</b><span>ALL SIGNAL</span><b>♪</b><span>NO SLEEP</span><b>♫</b><span>ALL SIGNAL</span><b>♪</b><span>NO SLEEP</span><b>♫</b><span>ALL SIGNAL</span><b>♪</b></div></div>
    <section className="section lineup-section" id="lineup"><div className="section-head reveal"><div><Eyebrow>01 / THE FREQUENCY</Eyebrow><h2>THE NIGHT<br />HAS A <em>LINEUP.</em></h2></div><a className="text-link" href="schedule.html">Full schedule <span aria-hidden="true">↗</span></a></div><div className="artist-grid"><ArtistCard artist={featuredArtists[0]} wide /><ArtistCard artist={featuredArtists[1]} /><ArtistCard artist={featuredArtists[2]} /></div><p className="section-footnote">Artist names and set details will appear here once confirmed.</p></section>
    <section className="manifesto-section"><div className="manifesto-art reveal"><div className="record-disc"><span className="record-label">AH<br />♫</span></div><span className="manifesto-orbit">SOUND IS A PLACE YOU CAN GO</span><span className="manifesto-note" aria-hidden="true">♪</span></div><div className="manifesto-copy reveal"><Eyebrow>02 / A DIFFERENT KIND OF NIGHT</Eyebrow><h2>LEAVE THE<br />ORDINARY<br /><em>OUTSIDE.</em></h2><p>One night world. A new pulse in every room. AFTERHOURS is a gathering built around discovery, deep listening and the feeling of losing track of time—in the best way.</p><a className="text-link" href="about.html">Get to know us <span aria-hidden="true">↗</span></a></div></section>
    <section className="schedule-preview section"><div className="section-head reveal"><div><Eyebrow>03 / YOUR NIGHT, UNFOLDING</Eyebrow><h2>INTO THE<br /><em>UNKNOWN.</em></h2></div><div className="preview-aside">The programme is being shaped.<br />Stay close for what comes next.</div></div><a className="schedule-tease reveal" href="schedule.html"><span className="tease-no">AH / PROGRAMME</span><strong>Explore the schedule</strong><span className="tease-status">TIMES &amp; STAGES TO BE ANNOUNCED</span><span className="tease-arrow" aria-hidden="true">↗</span></a></section>
    <section className="closing-cta"><span className="closing-note" aria-hidden="true">♫</span><Eyebrow>THE NIGHT IS CALLING</Eyebrow><h2>DON’T JUST<br /><em>HEAR ABOUT IT.</em></h2><a className="button button-lime" href="tickets.html">Find your way in <span aria-hidden="true">↗</span></a><p className="cta-caption">Ticket details will be published when confirmed.</p></section>
  </>;
}

const scheduleData = {
  one: Array.from({ length: 4 }, (_, i) => ({ n: `SET ${String(i + 1).padStart(2, '0')}` })),
  two: Array.from({ length: 4 }, (_, i) => ({ n: `SET ${String(i + 1).padStart(2, '0')}` }))
};

function SchedulePage() {
  const [day, setDay] = useState('one');
  return <>
    <PageHero atmosphere label="THE NIGHT, IN FREQUENCIES" title={<>THE<br /><em>SCHEDULE.</em></>} subline={<>Every set, every shift in the night.<br />We’ll fill in the frequencies as they’re confirmed.</>} index="02" />
    <section className="section schedule-section"><div className="schedule-controls"><div className="day-tabs" role="tablist" aria-label="Festival day">{[['one','Day 01'],['two','Day 02']].map(([key,label]) => <button key={key} className={`day-tab${day===key?' is-active':''}`} role="tab" aria-selected={day===key} aria-controls="schedule-table" id={`day-${key}`} onClick={() => setDay(key)}>{label}<small>DATE TBA</small></button>)}</div><div className="stage-label"><span className="live-dot" /> PERFORMANCE TIMES TO BE ANNOUNCED</div></div><div className="schedule-table" id="schedule-table" role="tabpanel" tabIndex="0" aria-labelledby={`day-${day}`} aria-live="polite">{scheduleData[day].map(set => <article className="set-row" key={set.n}><span className="set-time">{set.n}<br />TIME TO BE ANNOUNCED</span><strong className="set-artist">Artist name<br />to be announced</strong><span className="set-stage">Stage to be announced</span><span className="set-status">DETAILS PENDING</span></article>)}</div><p className="section-footnote">All schedule details are editable placeholders pending official confirmation.</p></section>
    <section className="closing-cta compact-cta"><Eyebrow>KEEP YOUR NIGHT OPEN</Eyebrow><h2>GOOD THINGS<br /><em>HAPPEN AFTER.</em></h2><a className="button button-pink" href="tickets.html">Ticket information <span aria-hidden="true">↗</span></a></section>
  </>;
}

function TicketsPage() {
  return <>
    <PageHero label="YOUR WAY INTO THE NIGHT" title={<>GET<br /><em>IN.</em></>} subline={<>Ticket details are on their way.<br />We’ll share the real thing as soon as it’s ready.</>} index="03" />
    <section className="section tickets-section"><div className="tickets-intro"><Eyebrow>CHOOSE YOUR FREQUENCY</Eyebrow><h2>THREE WAYS<br />TO <em>ARRIVE.</em></h2><p>Ticket types, inclusions and pricing are being confirmed by the festival team. The cards below are editable placeholders.</p></div><div className="ticket-grid">{[1,2,3].map((n) => <article className={`ticket-card reveal${n===2?' ticket-featured':''}`} key={n}><div className="ticket-top"><Eyebrow>TICKET / 0{n}</Eyebrow><span className="ticket-icon">{n===2?'♫':'♪'}</span></div>{n===2&&<span className="featured-flag">FEATURED EXPERIENCE</span>}<h3>Ticket tier<br /><em>to be announced</em></h3><div className="ticket-price">PRICE <span>—</span></div><ul><li>Inclusions to be confirmed</li><li>Access details to be confirmed</li><li>Terms to be confirmed</li></ul><button className="button button-disabled" disabled aria-describedby="booking-status">Booking link pending <span aria-hidden="true">↗</span></button></article>)}</div><p className="ticket-note" id="booking-status"><span className="live-dot" /> A genuine booking link will appear here when it’s available. No payment is taken on this page.</p></section>
    <section className="ticket-strip"><div className="ticket-wave-layer"><PlasmaWave colors={['#ff2f87','#a35cff']} speed={.42} speed1={.045} speed2={.032} bend1={.9} bend2={.6} thickness={.24} brightness={.63} glow={.72} core={.45} grain={.02} quality={.58} mouseInteraction intro opacity={.58} /></div><span className="ticket-strip-icon" aria-hidden="true">♫</span><p>NO FAKE CHECKOUTS.<br />JUST THE REAL NIGHT, WHEN IT’S READY.</p><span className="strip-mark">AH—003</span></section>
    <section className="closing-cta compact-cta"><Eyebrow>UNTIL THEN</Eyebrow><h2>STAY IN<br /><em>THE LOOP.</em></h2><a className="button button-pink" href="about.html">About the festival <span aria-hidden="true">↗</span></a></section>
  </>;
}

function AboutPage() {
  return <>
    <PageHero label="A PLACE BETWEEN HOURS" title={<>AFTER<br /><em>EVERYTHING.</em></>} subline={<>Not another night out.<br />A different world to step into.</>} index="04" />
    <section className="about-manifesto section"><div className="about-mark reveal"><Strands colors={['#ff2f87','#a35cff','#f8e8f4']} count={5} speed={.72} amplitude={.68} waviness={.82} thickness={.82} glow={.84} taper={1.05} spread={.9} intensity={.82} saturation={.88} scale={1.15} glass glassSize={.78} refraction={.72} dispersion={.5} rim={.72} energy={.55} interactive clickPulse maxDevicePixelRatio={1.35} className="about-strands" /><span className="about-mark-caption">TUNE IN<br />TO THE IN-BETWEEN</span></div><div className="about-copy reveal"><Eyebrow>THE IDEA / AFTERHOURS</Eyebrow><h2>WHEN THE<br />WORLD GOES<br /><em>QUIET.</em></h2><p>We turn the volume up. AFTERHOURS is an immersive night music festival—a meeting point for sound, light and the unexpected. A space to discover something new, move without a plan and let the hours blur at the edges.</p><p>Built for curious ears and open nights. The exact place, programme and dates will be announced soon.</p></div></section>
    <section className="about-values"><article className="value-row reveal"><span>01</span><h3>LISTEN<br /><em>DEEPER.</em></h3><p>Sound first. Every room shaped by rhythm, texture and the artists who take it somewhere new.</p><span className="value-note" aria-hidden="true">♪</span></article><article className="value-row reveal"><span>02</span><h3>LOSE<br /><em>THE CLOCK.</em></h3><p>A night that unfolds at its own pace. Arrive as you are; leave with a different frequency.</p><span className="value-note" aria-hidden="true">♫</span></article><article className="value-row reveal"><span>03</span><h3>FIND<br /><em>YOUR PEOPLE.</em></h3><p>One shared signal in the dark. Come for the music; stay for the feeling of being there.</p><span className="value-note" aria-hidden="true">♪</span></article></section>
    <section className="info-band section"><div className="info-heading"><Eyebrow>THE PRACTICAL FREQUENCIES</Eyebrow><h2>WHAT WE<br /><em>KNOW SO FAR.</em></h2></div><div className="info-list"><div className="info-row"><span>WHEN</span><strong>Date to be announced</strong><span>UPDATING SOON</span></div><div className="info-row"><span>WHERE</span><strong>Location to be announced</strong><span>UPDATING SOON</span></div><div className="info-row"><span>LINEUP</span><strong>Artist announcements pending</strong><span>UPDATING SOON</span></div></div></section>
    <section className="closing-cta compact-cta"><Eyebrow>WHEN THE FREQUENCY FINDS YOU</Eyebrow><h2>MEET US<br /><em>AFTER DARK.</em></h2><a className="button button-pink" href="tickets.html">Get ticket updates <span aria-hidden="true">↗</span></a></section>
  </>;
}

export default function App({ page }) {
  const Page = page === 'schedule' ? SchedulePage : page === 'tickets' ? TicketsPage : page === 'about' ? AboutPage : HomePage;
  useEffect(() => {
    const items = document.querySelectorAll('.reveal');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      items.forEach(item => item.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: .12, rootMargin: '0px 0px -24px 0px' });
    items.forEach((item, index) => { item.style.transitionDelay = `${Math.min(index % 4, 3) * 65}ms`; observer.observe(item); });
    return () => observer.disconnect();
  }, [page]);
  return <><Header page={page} /><main id="main"><Page /></main><Footer /></>;
}
