import SafeEffect from '../components/SafeEffect.jsx';
import { useMemo, useState } from 'react';
import SoftAurora from '../components/SoftAurora.jsx';
import PageHero from '../components/PageHero.jsx';
import { BeamedNotes, Equalizer, Quaver } from '../components/notes/Notes.jsx';
import { Countdown, Magnet, ScrambleText, SplitText } from '../components/type/Type.jsx';
import { useNow } from '../hooks.js';
import { FESTIVAL, LINEUP, PREVIEW_NOW, SCHEDULE, STAGES, UPCOMING } from '../data.js';

const t = (iso) => new Date(iso).getTime();

// live / next / later / done for every set, relative to `now`.
function withStatus(sets, now) {
  return STAGES.map((stage) => {
    const stageSets = sets.filter((s) => s.stage === stage.id).sort((a, b) => t(a.start) - t(b.start));
    let nextFound = false;
    return {
      ...stage,
      sets: stageSets.map((s) => {
        const start = t(s.start);
        const end = t(s.end);
        let status = 'later';
        if (now >= end) status = 'done';
        else if (now >= start) status = 'live';
        else if (!nextFound) { status = 'next'; nextFound = true; }
        const progress = status === 'live' ? (now - start) / (end - start) : 0;
        return { ...s, status, progress };
      })
    };
  });
}

const STATUS_LABEL = { live: 'Live now', next: 'Up next', later: 'Later', done: 'Finished' };

function currentDay(now) {
  for (const d of LINEUP) {
    const sets = SCHEDULE[d.day];
    const first = Math.min(...sets.map((s) => t(s.start)));
    const last = Math.max(...sets.map((s) => t(s.end)));
    if (now >= first - 6 * 36e5 && now <= last) return d.day;
  }
  return null;
}

export default function SchedulePage() {
  const realNow = useNow(15000);
  const [preview, setPreview] = useState(false);
  const now = preview ? t(PREVIEW_NOW) : realNow;
  const activeDay = currentDay(now);
  const [picked, setPicked] = useState(null);
  const day = picked || activeDay || 'fri';
  const stages = useMemo(() => withStatus(SCHEDULE[day], now), [day, now]);
  const before = now < t(FESTIVAL.doorsOpen);
  const liveSets = stages.flatMap((s) => s.sets.filter((x) => x.status === 'live'));

  return (
    <>
      <PageHero label="The night, set by set" title={'THE\nSCHEDULE.'} index="02" subline="Every set across three stages. Live sets light up while the weekend is on.">
        <SafeEffect><SoftAurora className="page-aurora" color1="#9b5cff" color2="#ff2f87" brightness={.55} scale={1.6} noiseAmplitude={.62} bandHeight={.52} bandSpread={1.15} enableMouseInteraction mouseInfluence={.16} opacity={.4} /></SafeEffect>
        <BeamedNotes className="page-hero-note" size={180} tone="violet" />
      </PageHero>

      <section className="section schedule" aria-labelledby="timetable-title">
        <h2 id="timetable-title" className="sr-only">Timetable</h2>
        <div className={`now-bar${liveSets.length ? ' is-live' : ''}`}>
          <div className="now-status" aria-live="polite">
            {liveSets.length ? (
              <>
                <span className="now-pill"><Equalizer /> Live now</span>
                <span className="now-text">{liveSets.map((s) => s.artist).join(' · ')}</span>
              </>
            ) : before ? (
              <>
                <span className="now-pill is-quiet">Current: {FESTIVAL.edition}</span>
                <span className="now-text">Doors open {FESTIVAL.dateLabel.split(' — ')[0]} MAR at 20:00</span>
              </>
            ) : (
              <>
                <span className="now-pill is-quiet">Between sets</span>
                <span className="now-text">Pick a night to see the timetable</span>
              </>
            )}
          </div>
          {before && !preview && <Countdown to={FESTIVAL.doorsOpen} className="now-countdown" />}
          <button type="button" className={`toggle${preview ? ' is-on' : ''}`} aria-pressed={preview} onClick={() => { setPreview((v) => !v); setPicked(null); }}>
            <span className="toggle-track"><span className="toggle-thumb" /></span>
            Preview Saturday 23:40
          </button>
        </div>

        <div className="day-tabs" role="tablist" aria-label="Festival night">
          {LINEUP.map((d) => (
            <button
              key={d.day} type="button" role="tab" id={`tab-${d.day}`} aria-controls="timetable" aria-selected={day === d.day}
              className={`day-tab${day === d.day ? ' is-active' : ''}`} onClick={() => setPicked(d.day)}
            >
              <span className="day-tab-name">{d.label}</span>
              <span className="day-tab-meta">{d.date} · {d.mood}{activeDay === d.day ? ' · Tonight' : ''}</span>
            </button>
          ))}
        </div>

        <div className="timetable" id="timetable" role="tabpanel" aria-labelledby={`tab-${day}`} key={day}>
          {stages.map((stage, si) => (
            <div className="stage-col" key={stage.id} style={{ '--i': si }}>
              <header className="stage-col-head">
                {si === 1 ? <BeamedNotes size={34} tone="pink" motion="none" /> : <Quaver size={18} tone={si ? 'violet' : 'pink'} motion="none" />}
                <div>
                  <h3>{stage.name}</h3>
                  <span>{stage.note}</span>
                </div>
              </header>
              <ol className="set-list">
                {stage.sets.map((s) => (
                  <li key={s.artist} className={`set set-${s.status}`} style={{ '--p': s.progress }}>
                    <span className="set-time">{s.startLabel} — {s.endLabel}</span>
                    <ScrambleText className="set-artist" text={s.artist} />
                    <span className={`set-status status-${s.status}`}>
                      {s.status === 'live' && <Equalizer bars={3} />}
                      {STATUS_LABEL[s.status]}
                    </span>
                    {s.status === 'live' && <span className="set-progress" aria-hidden="true" />}
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
        <p className="section-footnote">Placeholder times in IST. Sets after midnight belong to the same night.</p>
      </section>

      <section className="section upcoming" aria-labelledby="upcoming-title">
        <div className="section-head">
          <div>
            <p className="eyebrow">Upcoming weekends</p>
            <SplitText as="h2" id="upcoming-title" className="section-title" text={'THE NIGHTS\nKEEP COMING.'} />
          </div>
        </div>
        <div className="upcoming-list">
          <article className="upcoming-row is-current reveal">
            <span className="upcoming-id">01</span>
            <div>
              <h3>{FESTIVAL.edition} · Opening Weekend</h3>
              <p>{FESTIVAL.dateLabel} · Three stages, twenty-one artists</p>
            </div>
            <span className="upcoming-status"><span className="live-dot" />On sale now</span>
            <a className="button button-cta" href="tickets.html">Buy tickets <span aria-hidden="true">↗</span></a>
          </article>
          {UPCOMING.map((u) => (
            <article className="upcoming-row reveal" key={u.id}>
              <span className="upcoming-id">{u.id}</span>
              <div>
                <h3>Weekend {u.id} · {u.title}</h3>
                <p>{u.date} · {u.note}</p>
              </div>
              <span className="upcoming-status">{u.status}</span>
              <span className="upcoming-arrow" aria-hidden="true">→</span>
            </article>
          ))}
        </div>
      </section>

      <section className="closing-cta compact" aria-labelledby="schedule-cta">
        <p className="eyebrow">Keep your weekend open</p>
        <SplitText as="h2" id="schedule-cta" className="cta-title" text={'GOOD THINGS\nHAPPEN AFTER.'} hoverBeat />
        <Magnet className="button button-cta button-xl" href="tickets.html">Buy tickets <span aria-hidden="true">↗</span></Magnet>
      </section>
    </>
  );
}
