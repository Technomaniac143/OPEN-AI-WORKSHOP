import SafeEffect from '../components/SafeEffect.jsx';
import { useEffect, useRef, useState } from 'react';
import PlasmaWave from '../components/PlasmaWave.jsx';
import PageHero from '../components/PageHero.jsx';
import { BeamedNotes, Quaver } from '../components/notes/Notes.jsx';
import { Magnet, SplitText } from '../components/type/Type.jsx';
import { FAQ, FESTIVAL, LINEUP, TICKETS, formatPrice } from '../data.js';

const MAX_QTY = 8;

function Stepper({ value, onChange, label }) {
  return (
    <div className="stepper" role="group" aria-label={`${label} quantity`}>
      <button type="button" onClick={() => onChange(Math.max(0, value - 1))} disabled={value === 0} aria-label={`Remove one ${label}`}>−</button>
      <output aria-live="polite">{value}</output>
      <button type="button" onClick={() => onChange(Math.min(MAX_QTY, value + 1))} disabled={value === MAX_QTY} aria-label={`Add one ${label}`}>+</button>
    </div>
  );
}

export default function TicketsPage() {
  const [qty, setQty] = useState({ night: 0, weekend: 1, vip: 0 });
  const [night, setNight] = useState('sat');
  const [notice, setNotice] = useState(false);
  const dialogRef = useRef(null);

  const lines = TICKETS.filter((tk) => qty[tk.id] > 0);
  const count = lines.reduce((n, tk) => n + qty[tk.id], 0);
  const total = lines.reduce((n, tk) => n + qty[tk.id] * tk.price, 0);
  const nightLabel = LINEUP.find((d) => d.day === night).label;

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (notice && !d.open) d.showModal();
    if (!notice && d.open) d.close();
  }, [notice]);

  const checkout = () => {
    if (!count) return;
    if (FESTIVAL.checkoutUrl) {
      window.open(FESTIVAL.checkoutUrl, '_blank', 'noopener');
      return;
    }
    setNotice(true);
  };

  return (
    <>
      <PageHero label="Your way into the night" title={'GET\nIN.'} index="03" subline="Pick your pass, choose how many, and you're in. Wristbands are scanned at the gate from 20:00.">
        <BeamedNotes className="page-hero-note" size={180} tone="pink" />
      </PageHero>

      <section className="section tickets" aria-labelledby="passes-title">
        <div className="tickets-layout">
          <div>
            <p className="eyebrow">Choose your frequency</p>
            <SplitText as="h2" id="passes-title" className="section-title" text={'THREE WAYS\nTO ARRIVE.'} />
            <div className="ticket-grid">
              {TICKETS.map((tk, i) => (
                <article className={`ticket-card reveal${tk.featured ? ' is-featured' : ''}${qty[tk.id] ? ' is-selected' : ''}`} key={tk.id} style={{ '--i': i }}>
                  {tk.featured && <span className="ticket-flag">Most picked</span>}
                  <div className="ticket-top">
                    <span className="ticket-kicker">{tk.kicker}</span>
                    {tk.id === 'weekend' ? <BeamedNotes size={44} tone="pink" motion="bounce" /> : <Quaver size={22} tone={tk.id === 'vip' ? 'violet' : 'pink'} motion="bounce" />}
                  </div>
                  <h3>{tk.name}</h3>
                  <p className="ticket-price">{formatPrice(tk.price)}<span>per person</span></p>
                  <ul>{tk.perks.map((p) => <li key={p}>{p}</li>)}</ul>
                  {tk.id === 'night' && (
                    <label className="night-select">
                      <span>Night</span>
                      <select value={night} onChange={(e) => setNight(e.target.value)}>
                        {LINEUP.map((d) => <option key={d.day} value={d.day}>{d.label} · {d.date}</option>)}
                      </select>
                    </label>
                  )}
                  <div className="ticket-buy">
                    <Stepper label={tk.name} value={qty[tk.id]} onChange={(v) => setQty((q) => ({ ...q, [tk.id]: v }))} />
                    {!qty[tk.id] && (
                      <button type="button" className="button button-ghost" onClick={() => setQty((q) => ({ ...q, [tk.id]: 1 }))}>Add</button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>

          <aside className="order" aria-labelledby="order-title">
            <h2 id="order-title" className="order-title">Your order</h2>
            {lines.length ? (
              <ul className="order-lines">
                {lines.map((tk) => (
                  <li key={tk.id}>
                    <span>{qty[tk.id]} × {tk.name}{tk.id === 'night' ? ` (${nightLabel})` : ''}</span>
                    <strong>{formatPrice(qty[tk.id] * tk.price)}</strong>
                  </li>
                ))}
              </ul>
            ) : <p className="order-empty">No passes yet. Add one to continue.</p>}
            <div className="order-total">
              <span>Total</span>
              <strong>{formatPrice(total)}</strong>
            </div>
            <p className="order-fine">Taxes and booking fees are shown at checkout.</p>
            <Magnet as="button" type="button" className="button button-cta button-xl order-cta" onClick={checkout} disabled={!count} strength={.2}>
              {count ? `Buy ${count} ${count === 1 ? 'ticket' : 'tickets'}` : 'Buy tickets'} <span aria-hidden="true">↗</span>
            </Magnet>
            <p className="order-fine">{FESTIVAL.dateLabel} · {FESTIVAL.venue}</p>
          </aside>
        </div>
      </section>

      <section className="ticket-strip" aria-label="Entry information">
        <div className="ticket-wave-layer" aria-hidden="true">
          <SafeEffect><PlasmaWave colors={['#ff2f87', '#9b5cff']} speed={.42} speed1={.045} speed2={.032} bend1={.9} bend2={.6} thickness={.24} brightness={.63} glow={.72} core={.45} grain={.02} quality={.58} mouseInteraction intro opacity={.6} /></SafeEffect>
        </div>
        <Quaver size={40} tone="ink" motion="bounce" />
        <p>DOORS 20:00 · LAST ENTRY 01:00 · 18+ WITH PHOTO ID</p>
      </section>

      <section className="section faq" aria-labelledby="faq-title">
        <div className="faq-layout">
          <div>
            <p className="eyebrow">Before you go</p>
            <SplitText as="h2" id="faq-title" className="section-title" text={'GOOD TO\nKNOW.'} />
          </div>
          <div className="faq-list">
            {FAQ.map(([q, a]) => (
              <details className="faq-item reveal" key={q}>
                <summary>{q}<span aria-hidden="true">+</span></summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <dialog className="notice" ref={dialogRef} onClose={() => setNotice(false)} aria-labelledby="notice-title">
        <BeamedNotes size={64} tone="pink" />
        <h2 id="notice-title">Ticket sales open soon</h2>
        <p>This is a preview of the AFTERHOURS checkout, so no payment was taken. Your selection:</p>
        <ul className="order-lines">
          {lines.map((tk) => (
            <li key={tk.id}><span>{qty[tk.id]} × {tk.name}</span><strong>{formatPrice(qty[tk.id] * tk.price)}</strong></li>
          ))}
        </ul>
        <div className="order-total"><span>Total</span><strong>{formatPrice(total)}</strong></div>
        <form method="dialog"><button className="button button-cta" type="submit">Got it</button></form>
      </dialog>
    </>
  );
}
