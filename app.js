(() => {
  const pages = [ ['home','Home','index.html'], ['schedule','Schedule','schedule.html'], ['tickets','Tickets','tickets.html'], ['about','About','about.html'] ];
  const page = document.body.dataset.page || 'home';
  const header = document.querySelector('#site-header');
  const footer = document.querySelector('#site-footer');
  header.innerHTML = `<header class="site-header"><a class="brand" href="index.html" aria-label="AFTERHOURS home"><span class="brand-mark" aria-hidden="true">♫</span><span class="brand-name">AFTERHOURS<small>AN IMMERSIVE NIGHT FESTIVAL</small></span></a><button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="primary-nav">≡</button><nav class="site-nav" id="primary-nav" aria-label="Primary navigation">${pages.map(([id,name,url]) => `<a href="${url}" ${page===id?'aria-current="page"':''}>${name}</a>`).join('')}<a class="nav-ticket" href="tickets.html">Get tickets <span aria-hidden="true">↗</span></a></nav></header>`;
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
})();
