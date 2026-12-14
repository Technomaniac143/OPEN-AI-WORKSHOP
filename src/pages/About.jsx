import SafeEffect from '../components/SafeEffect.jsx';
import Strands from '../components/Strands.jsx';
import PageHero from '../components/PageHero.jsx';
import { BeamedNotes, NoteField, Quaver } from '../components/notes/Notes.jsx';
import { CountUp, Magnet, ScrollWords, SplitText } from '../components/type/Type.jsx';
import { FESTIVAL, LINEUP, STAGES } from '../data.js';

const VALUES = [
  ['01', 'LISTEN', 'DEEPER.', 'Sound comes first. Every room is tuned for the artists playing it, from the open-air main stage to the courtyard.'],
  ['02', 'LOSE', 'THE CLOCK.', 'The night runs at its own pace. Arrive as you are and leave on a different frequency.'],
  ['03', 'FIND', 'YOUR PEOPLE.', 'One shared signal in the dark. Come for the music and stay for the people around you.']
];

export default function AboutPage() {
  const artists = LINEUP.reduce((n, d) => n + d.artists.length, 0);
  return (
    <>
      <PageHero label="A place between hours" title={'AFTER\nEVERYTHING.'} index="04" subline="Not another night out. A weekend-long world of sound, light and the people who stay until sunrise.">
        <Quaver className="page-hero-note" size={120} tone="violet" />
      </PageHero>

      <section className="section manifesto" aria-label="Manifesto">
        <p className="eyebrow">The idea</p>
        <ScrollWords className="manifesto-text" text="When the city goes quiet, we turn the volume up. AFTERHOURS is a weekend music festival that begins after dark and ends with the sunrise. Three stages, three nights, and a crowd that came to listen." />
      </section>

      <section className="stats" aria-label="The weekend in numbers">
        {[
          [3, '', 'Nights'],
          [STAGES.length, '', 'Stages'],
          [artists, '', 'Artists'],
          [27, 'h', 'Of music']
        ].map(([n, s, l]) => (
          <div className="stat reveal" key={l}>
            <span className="stat-value"><CountUp to={n} suffix={s} /></span>
            <span className="stat-label">{l}</span>
          </div>
        ))}
      </section>

      <section className="section identity" aria-labelledby="identity-title">
        <div className="identity-art reveal" aria-hidden="true">
          <SafeEffect><Strands colors={['#ff2f87', '#9b5cff', '#f4f1f6']} count={5} speed={.72} amplitude={.68} waviness={.82} thickness={.82} glow={.84} taper={1.05} spread={.9} intensity={.82} saturation={.88} scale={1.15} glass glassSize={.78} refraction={.72} dispersion={.5} rim={.72} energy={.55} interactive clickPulse maxDevicePixelRatio={1.35} className="about-strands" /></SafeEffect>
          <div className="identity-notes">
            <Quaver size={90} tone="pink" />
            <BeamedNotes size={150} tone="ink" />
          </div>
        </div>
        <div className="identity-copy">
          <p className="eyebrow">The sign</p>
          <SplitText as="h2" id="identity-title" className="section-title" text={'ONE NOTE,\nTHEN TWO.'} />
          <p>The eighth note is the beat that keeps a night moving. Beam two together and you have a rhythm, the moment one person dancing becomes a crowd.</p>
          <p>That is the AFTERHOURS mark. You will find it on the wristbands, on every stage and in every click on this site.</p>
        </div>
      </section>

      <section className="values" aria-label="What we believe">
        {VALUES.map(([n, a, b, text], i) => (
          <article className="value-row reveal" key={n}>
            <span className="value-num">{n}</span>
            <h3>{a} <em>{b}</em></h3>
            <p>{text}</p>
            {i === 1 ? <BeamedNotes size={48} tone="violet" motion="bounce" /> : <Quaver size={26} tone="pink" motion="bounce" />}
          </article>
        ))}
      </section>

      <section className="section info" aria-labelledby="info-title">
        <div className="section-head">
          <div>
            <p className="eyebrow">Practical frequencies</p>
            <SplitText as="h2" id="info-title" className="section-title" text={'WHERE &\nWHEN.'} />
          </div>
        </div>
        <dl className="info-list">
          {[
            ['When', FESTIVAL.dateLabel, 'Friday to Sunday'],
            ['Doors', FESTIVAL.hours, 'Last entry 01:00'],
            ['Where', FESTIVAL.venue, FESTIVAL.city],
            ['Who', '18+ only', 'Photo ID at the gate']
          ].map(([k, v, s]) => (
            <div className="info-row reveal" key={k}>
              <dt>{k}</dt>
              <dd><strong>{v}</strong><span>{s}</span></dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="closing-cta compact" aria-labelledby="about-cta">
        <NoteField count={8} seed={19} />
        <p className="eyebrow">When the frequency finds you</p>
        <SplitText as="h2" id="about-cta" className="cta-title" text={'MEET US\nAFTER DARK.'} hoverBeat />
        <Magnet className="button button-cta button-xl" href="tickets.html">Buy tickets <span aria-hidden="true">↗</span></Magnet>
      </section>
    </>
  );
}
