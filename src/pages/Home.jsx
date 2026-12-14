import SafeEffect from '../components/SafeEffect.jsx';
import { useState } from 'react';
import CrystalizedBall from '../components/CrystalizedBall.jsx';
import { BeamedNotes, Equalizer, NoteField, Quaver } from '../components/notes/Notes.jsx';
import { Countdown, Magnet, Marquee, RotatingWord, ScrambleText, SplitText } from '../components/type/Type.jsx';
import { FESTIVAL, LINEUP, SCHEDULE, STAGES, TICKETS, formatPrice } from '../data.js';

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <NoteField count={16} seed={11} />
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-copy">
        <p className="eyebrow"><Equalizer className="eyebrow-eq" /> {FESTIVAL.edition} · {FESTIVAL.dateLabel}</p>
        <h1 id="hero-title" className="hero-title" aria-label="AFTERHOURS">
          <SplitText text="AFTER" className="hero-line" hoverBeat stagger={55} />
          <SplitText text="HOURS" className="hero-line is-outline" hoverBeat delay={260} stagger={55} />
        </h1>
        <p className="hero-deck reveal">
          Three nights. Three stages. One long{' '}
          <RotatingWord words={['Friday', 'Saturday', 'Sunday']} className="deck-word" />{' '}
          after dark.
        </p>
        <div className="hero-actions reveal">
          <Magnet className="button button-cta button-xl" href="tickets.html">
            Buy tickets <span aria-hidden="true">↗</span>
          </Magnet>
          <a className="text-link" href="#lineup">See the lineup <span aria-hidden="true">↓</span></a>
        </div>
        <div className="hero-countdown reveal">
          <span className="meta-label">Doors open in</span>
          <Countdown to={FESTIVAL.doorsOpen} />
        </div>
      </div>

      <div className="hero-art" aria-hidden="true">
        <div className="crystal-ball-wrap">
          <SafeEffect><CrystalizedBall preset="plasma" color="#ff2f87" theme="dark" size={.66} strands={3} crackle={.5} flares={.34} glow={.66} sparks={.32} particleCount={2600} fill={.42} motion="rise" particleShape="square" depth={.48} sway={.38} twinkle={.3} haze={.4} speed={.48} dustSpeed={.42} interactive hoverStrength={.58} intro /></SafeEffect>
        </div>
        <div className="hero-mark">
          <BeamedNotes size={230} tone="ink" double />
        </div>
        <Quaver className="orbit orbit-a" size={54} tone="pink" motion="bounce" />
        <Quaver className="orbit orbit-b" size={34} tone="violet" motion="bounce" />
        <BeamedNotes className="orbit orbit-c" size={58} tone="violet" motion="bounce" />
        <span className="art-label art-label-top">FREQ. 001 — NO SLEEP / ALL SIGNAL</span>
        <span className="art-label art-label-bottom">{FESTIVAL.hours} · {FESTIVAL.city.toUpperCase()}</span>
      </div>

      <div className="hero-bottom" aria-hidden="true">
        <span>{FESTIVAL.venue}</span>
        <span className="scroll-line" />
        <span>Scroll</span>
      </div>
    </section>
  );
}

function DayBand() {
  return (
    <Marquee className="day-band" speed={30} label="Festival days">
      <span>FRI 19 · WARM-UP NIGHT</span>
      <Quaver size={26} tone="ink" motion="none" />
      <span>SAT 20 · PEAK NIGHT</span>
      <BeamedNotes size={40} tone="ink" motion="none" />
      <span>SUN 21 · SUNRISE SESSION</span>
      <Quaver size={26} tone="ink" motion="none" />
    </Marquee>
  );
}

function Lineup() {
  const [day, setDay] = useState('all');
  const days = day === 'all' ? LINEUP : LINEUP.filter((d) => d.day === day);
  return (
    <section className="section lineup" id="lineup" aria-labelledby="lineup-title">
      <div className="section-head">
        <div>
          <p className="eyebrow">01 / The lineup</p>
          <SplitText as="h2" id="lineup-title" className="section-title" text={'TWENTY-ONE\nARTISTS.'} />
        </div>
        <div className="filter-tabs" role="group" aria-label="Filter lineup by night">
          {[['all', 'All nights'], ...LINEUP.map((d) => [d.day, d.label])].map(([key, label]) => (
            <button key={key} type="button" className={`chip${day === key ? ' is-active' : ''}`} aria-pressed={day === key} onClick={() => setDay(key)}>{label}</button>
          ))}
        </div>
      </div>

      <div className="poster" key={day}>
        {days.map((d) => {
          const head = d.artists.find((a) => a.tier === 1);
          const support = d.artists.filter((a) => a.tier === 2);
          const rest = d.artists.filter((a) => a.tier === 3);
          return (
            <article className="poster-day reveal" key={d.day}>
              <header className="poster-day-head">
                <span className="poster-date">{d.label.toUpperCase()} · {d.date}</span>
                <span className="poster-mood">{d.mood}</span>
              </header>
              <p className="poster-headliner">
                <ScrambleText text={head.name.toUpperCase()} />
                <span className="poster-meta">{head.genre} · {head.origin}</span>
              </p>
              <p className="poster-support">
                {support.map((a, i) => (
                  <span key={a.name}>
                    {i > 0 && <BeamedNotes size={30} tone="pink" motion="none" className="poster-sep" />}
                    <ScrambleText text={a.name.toUpperCase()} />
                  </span>
                ))}
              </p>
              <p className="poster-rest">
                {rest.map((a, i) => (
                  <span key={a.name}>
                    {i > 0 && <Quaver size={10} tone="violet" motion="none" className="poster-sep" />}
                    <ScrambleText text={a.name.toUpperCase()} />
                  </span>
                ))}
              </p>
            </article>
          );
        })}
      </div>
      <p className="section-footnote">Placeholder lineup. Hover a name to tune it in.</p>
    </section>
  );
}

function Weekend() {
  return (
    <section className="section weekend" aria-labelledby="weekend-title">
      <div className="section-head">
        <div>
          <p className="eyebrow">02 / This weekend</p>
          <SplitText as="h2" id="weekend-title" className="section-title" text={'THREE NIGHTS,\nTHREE ROOMS.'} />
        </div>
        <a className="text-link" href="schedule.html">Full schedule <span aria-hidden="true">↗</span></a>
      </div>
      <div className="night-cards">
        {LINEUP.map((d, i) => {
          const sets = SCHEDULE[d.day];
          const head = sets.find((s) => s.artist === d.artists[0].name);
          return (
            <a className="night-card reveal" href="schedule.html" key={d.day} style={{ '--i': i }}>
              <span className="night-num">0{i + 1}</span>
              <span className="night-day">{d.label}</span>
              <span className="night-date">{d.date} · {d.mood}</span>
              <span className="night-head">
                <span className="meta-label">Headliner</span>
                {d.artists[0].name}
                <span className="night-time">{head.startLabel} — {head.endLabel} · {STAGES.find((s) => s.id === head.stage).name}</span>
              </span>
              <span className="night-arrow" aria-hidden="true">↗</span>
              {i === 1
                ? <BeamedNotes className="night-note" size={120} tone="pink" motion="bounce" />
                : <Quaver className="night-note" size={70} tone={i ? 'violet' : 'pink'} motion="bounce" />}
            </a>
          );
        })}
      </div>
    </section>
  );
}

function Stages() {
  return (
    <section className="stages" aria-label="Stages">
      {STAGES.map((s, i) => (
        <div className="stage-row reveal" key={s.id}>
          <span className="stage-index">STAGE 0{i + 1}</span>
          <ScrambleText className="stage-name" text={s.name.toUpperCase()} />
          <span className="stage-note">{s.note}</span>
        </div>
      ))}
    </section>
  );
}

function ClosingCta() {
  return (
    <section className="closing-cta" aria-labelledby="cta-title">
      <NoteField count={10} seed={3} />
      <p className="eyebrow">The night is calling</p>
      <SplitText as="h2" id="cta-title" className="cta-title" text={'DON’T JUST\nHEAR ABOUT IT.'} hoverBeat />
      <Magnet className="button button-cta button-xl" href="tickets.html">Buy tickets <span aria-hidden="true">↗</span></Magnet>
      <p className="cta-caption">{TICKETS.map((t) => `${t.name} ${formatPrice(t.price)}`).join(' · ')}</p>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <DayBand />
      <Lineup />
      <Stages />
      <Weekend />
      <ClosingCta />
    </>
  );
}
