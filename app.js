(() => {
  const pages = [ ['home','Home','index.html'], ['schedule','Schedule','schedule.html'], ['tickets','Tickets','tickets.html'], ['about','About','about.html'] ];
  const page = document.body.dataset.page || 'home';
  const header = document.querySelector('#site-header');
  const footer = document.querySelector('#site-footer');
  header.innerHTML = `<header class="site-header"><a class="brand" href="index.html" aria-label="AFTERHOURS home"><span class="brand-mark" aria-hidden="true"><span>♫</span><svg class="brand-electric" viewBox="0 0 52 52"><path d="M8 17 13 14 15 8 19 13 25 10 26 5 30 12 37 10 36 16 43 18 40 23 47 27 40 30 44 36 36 36 35 44 30 40 25 47 22 40 16 44 15 37 8 38 12 31 5 27 11 24 7 20Z"/><path d="M13 35 17 32 19 27M37 15 34 20 35 24M29 43 30 37"/></svg></span><span class="brand-name">AFTERHOURS<small>AN IMMERSIVE NIGHT FESTIVAL</small></span></a><button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="primary-nav">≡</button><nav class="site-nav" id="primary-nav" aria-label="Primary navigation">${pages.map(([id,name,url]) => `<a href="${url}" ${page===id?'aria-current="page"':''}>${name}</a>`).join('')}<a class="nav-ticket" href="tickets.html">Get tickets <span aria-hidden="true">↗</span></a></nav></header>`;
  footer.innerHTML = `<footer class="site-footer"><a href="index.html" class="footer-brand">AFTER<span>HOURS</span> ♫</a><nav class="footer-links" aria-label="Footer navigation">${pages.map(([,name,url])=>`<a href="${url}">${name}</a>`).join('')}</nav><div class="footer-meta">AN IMMERSIVE NIGHT MUSIC FESTIVAL<br>DATE &amp; LOCATION TO BE ANNOUNCED</div></footer>`;

  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', String(open)); menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation'); menu.textContent = open ? '×' : '≡'; nav.classList.toggle('is-open', open); });

  // Festival data stays visibly marked as editable until confirmed by the organiser.
  const scheduleData = {
    one: Array.from({length: 4}, (_, i) => ({ slot: `SET ${String(i + 1).padStart(2, '0')}`, time: 'TIME TO BE ANNOUNCED', artist: 'Artist name to be announced', stage: 'Stage to be announced', status: 'DETAILS PENDING' })),
    two: Array.from({length: 4}, (_, i) => ({ slot: `SET ${String(i + 1).padStart(2, '0')}`, time: 'TIME TO BE ANNOUNCED', artist: 'Artist name to be announced', stage: 'Stage to be announced', status: 'DETAILS PENDING' }))
  };
  const table = document.querySelector('#schedule-table');
  function renderSchedule(day) {
    if (!table) return;
    table.innerHTML = scheduleData[day].map(set => `<article class="set-row"><span class="set-time">${set.slot}<br>${set.time}</span><strong class="set-artist">${set.artist}</strong><span class="set-stage">${set.stage}</span><span class="set-status">${set.status}</span></article>`).join('');
    table.dataset.day = day;
  }
  if (table) {
    renderSchedule('one');
    document.querySelectorAll('.day-tab').forEach(tab => tab.addEventListener('click', () => {
      document.querySelectorAll('.day-tab').forEach(item => { const active = item === tab; item.classList.toggle('is-active', active); item.setAttribute('aria-selected', String(active)); });
      table.setAttribute('aria-labelledby', tab.id);
      renderSchedule(tab.dataset.day);
    }));
  }

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }), { threshold: .12, rootMargin: '0px 0px -24px 0px' });
    revealItems.forEach((item,index) => { item.style.transitionDelay = `${Math.min(index % 4,3) * 65}ms`; observer.observe(item); });
  } else revealItems.forEach(item => item.classList.add('is-visible'));

  // Gentle pointer response is decorative and disabled on touch or reduced motion devices.
  const art = document.querySelector('.hero-art');
  if (art && matchMedia('(pointer:fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    art.addEventListener('pointermove', event => { const bounds = art.getBoundingClientRect(); const x = (event.clientX - bounds.left) / bounds.width - .5; const y = (event.clientY - bounds.top) / bounds.height - .5; art.style.setProperty('--pointer-x', `${x * 8}px`); art.style.setProperty('--pointer-y', `${y * 8}px`); });
    art.addEventListener('pointerleave', () => { art.style.setProperty('--pointer-x','0px'); art.style.setProperty('--pointer-y','0px'); });
  }

  // Web Threads inspired hero field: cursor pinch points wake the lines; clicks send a soft pulse.
  const threadCanvas = document.querySelector('.thread-canvas');
  if (threadCanvas) {
    const ctx = threadCanvas.getContext('2d', { alpha: true });
    if (ctx) {
      const bounds = threadCanvas.parentElement;
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      let width = 0, height = 0, pointer = null, pulse = null, frame = 0, lastDraw = 0;
      const motes = Array.from({ length: 24 }, (_, i) => ({ x: (i * 73.7 % 100) / 100, y: (i * 39.1 % 100) / 100, phase: i * 1.73, speed: .35 + (i % 5) * .08 }));
      function resize() {
        const rect = threadCanvas.getBoundingClientRect();
        const ratio = Math.min(window.devicePixelRatio || 1, 1.35);
        width = rect.width; height = rect.height;
        threadCanvas.width = Math.max(1, Math.round(width * ratio));
        threadCanvas.height = Math.max(1, Math.round(height * ratio));
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        draw(performance.now(), true);
      }
      function trace(isVertical, index, time) {
        const count = isVertical ? 10 : 9;
        const pos = (index + 1) / (count + 1);
        const steps = 56;
        ctx.beginPath();
        for (let step = 0; step <= steps; step++) {
          const t = step / steps;
          let x = isVertical ? pos * width : t * width;
          let y = isVertical ? t * height : pos * height;
          const phase = index * .72 + t * 5.8 + time * .00016;
          const wave = Math.sin(phase) * 5 + Math.sin(phase * .43 + 1.5) * 4;
          if (isVertical) x += wave; else y += wave;
          if (pointer) {
            const dx = x - pointer.x, dy = y - pointer.y;
            const influence = Math.exp(-(dx * dx + dy * dy) / 17500);
            x += dx * influence * -.09;
            y += dy * influence * -.09;
          }
          if (pulse) {
            const dx = x - pulse.x, dy = y - pulse.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const radius = ((time - pulse.start) * .38) % 280;
            const wave = Math.max(0, 1 - Math.abs(distance - radius) / 34) * Math.max(0, 1 - (time - pulse.start) / 1300);
            x += dx * wave * .055;
            y += dy * wave * .055;
          }
          if (step === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      function draw(time, force = false) {
        if (!width || !height || (!force && time - lastDraw < 32)) return;
        lastDraw = time;
        ctx.clearRect(0, 0, width, height);
        const fade = ctx.createLinearGradient(0, 0, width, height);
        fade.addColorStop(0, 'rgba(255,86,153,.22)');
        fade.addColorStop(.52, 'rgba(172,111,255,.4)');
        fade.addColorStop(1, 'rgba(255,47,135,.18)');
        ctx.lineWidth = .72;
        ctx.strokeStyle = fade;
        ctx.shadowBlur = 8;
        ctx.shadowColor = 'rgba(164,91,255,.28)';
        for (let i = 0; i < 9; i++) trace(false, i, time);
        for (let i = 0; i < 10; i++) trace(true, i, time);
        ctx.shadowBlur = 0;
        motes.forEach(mote => {
          const x = mote.x * width + Math.sin(time * .00022 * mote.speed + mote.phase) * 8;
          const y = mote.y * height + Math.cos(time * .00019 * mote.speed + mote.phase) * 7;
          const near = pointer ? Math.exp(-((x-pointer.x)**2 + (y-pointer.y)**2) / 12500) : 0;
          const alpha = .14 + (Math.sin(time * .001 * mote.speed + mote.phase) + 1) * .13 + near * .55;
          ctx.beginPath(); ctx.arc(x, y, 1 + near * 1.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,139,190,${alpha})`; ctx.fill();
        });
        if (pulse && time - pulse.start > 1350) pulse = null;
        if (!reduced && !document.hidden) frame = requestAnimationFrame(draw);
      }
      const updatePointer = event => { const rect = bounds.getBoundingClientRect(); pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top }; };
      bounds.addEventListener('pointermove', updatePointer, { passive: true });
      bounds.addEventListener('pointerleave', () => { pointer = null; }, { passive: true });
      bounds.addEventListener('pointerdown', event => { const rect = bounds.getBoundingClientRect(); pulse = { x: event.clientX - rect.left, y: event.clientY - rect.top, start: performance.now() }; }, { passive: true });
      window.addEventListener('resize', resize, { passive: true });
      document.addEventListener('visibilitychange', () => { if (document.hidden) cancelAnimationFrame(frame); else if (!reduced) frame = requestAnimationFrame(draw); });
      resize();
      if (!reduced) frame = requestAnimationFrame(draw);
    }
  }
})();
