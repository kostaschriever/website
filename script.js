{
  const S = window.SITE || {};
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = s => document.querySelector(s);
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const secs = t => { if (t === '' || t == null) return null; const p = String(t).split(':').map(Number); return p.reduce((a, b) => a * 60 + b, 0); };
  const dur = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const thumb = (id, tall) => `https://i.ytimg.com/vi/${esc(id)}/${tall ? 'oardefault' : 'maxresdefault'}.jpg`;
  const embed = (id, start, end) => `https://www.youtube-nocookie.com/embed/${esc(id)}?autoplay=1&rel=0&playsinline=1&modestbranding=1${start != null ? '&start=' + start : ''}${end != null ? '&end=' + end : ''}`;
  const ph = (big, small) => `<div class="ph"><b>${big}</b><span>${small}</span></div>`;
  const iframe = (src, title) => `<iframe src="${src}" title="${esc(title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;

  /* Video in een vak: eigen clip (stil, loopt) of YouTube-thumbnail; klik = afspelen met geluid */
  function mountVideo(box, { id, start, end, clip, poster, title, tall, empty, manual }) {
    const frame = document.createElement('div');
    frame.className = 'frame';
    box.prepend(frame);
    const draw = () => {
      if (!id && !clip) { frame.innerHTML = ph(empty || 'Video volgt', 'hier komt je beste stukje'); return; }
      frame.innerHTML = (clip
        ? `<video src="${esc(clip)}"${poster ? ` poster="${esc(poster)}"` : ''} muted loop playsinline preload="metadata"></video>`
        : `<img src="${thumb(id, tall)}" alt="" loading="lazy">`) + (id ? `<button class="play" aria-label="Speel ${esc(title)}"></button>` : '');
      const img = frame.querySelector('img');
      img?.addEventListener('error', () => { img.src = `https://i.ytimg.com/vi/${esc(id)}/hqdefault.jpg`; }, { once: true });
      const v = frame.querySelector('video');
      if (v && !RM && !manual) clipObserver.observe(v);
      frame.querySelector('.play')?.addEventListener('click', () => { frame.innerHTML = iframe(embed(id, start, end), title); });
    };
    draw();
    return () => { if (frame.querySelector('iframe')) draw(); };
  }
  // stille clips spelen alleen als ze in beeld zijn
  const clipObserver = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause()), { threshold: .3 });

  /* ---------- Hero ---------- */
  let li = 0;
  const letters = (word, cls = '') => [...word].map((ch, i) => `<span class="l${cls && i === 1 ? ' ' + cls : ''}" style="--i:${li++}">${esc(ch)}</span>`).join('');
  $('h1').innerHTML = `<span class="w1">${letters('Kosta', 'px')}</span><span class="w2">${letters('Schriever')}</span>`;
  $('#me').innerHTML = S.photo
    ? `<img src="${esc(S.photo)}" alt="Kosta Schriever met camera">`
    : `<div class="me__ph"><b>Jouw foto</b><span>uitgeknipt, met camera</span></div>`;

  document.querySelectorAll('.tape__row').forEach(row => {
    const html = row.dataset.words.split(',').map(w => `<span>${esc(w)}<i>✦</i></span>`).join('');
    row.innerHTML = html.repeat(4);
  });

  /* ---------- Showreel ---------- */
  const reel = S.showreel || {};
  const reelBox = $('#reelBox');
  if (reel.file) {
    reelBox.innerHTML = `<video src="${esc(reel.file)}" autoplay muted loop playsinline></video>` + (reel.id ? '<button class="play" aria-label="Bekijk showreel met geluid"></button>' : '');
    reelBox.querySelector('.play')?.addEventListener('click', () => { reelBox.innerHTML = iframe(embed(reel.id), 'Showreel'); });
  } else {
    mountVideo(reelBox, { id: reel.id, title: 'Showreel', empty: 'Showreel volgt' });
  }

  /* ---------- Werk: tabbladen ---------- */
  const resets = { long: [], break: [] };
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const selectTab = (tab, focus) => {
    tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
      $('#' + t.getAttribute('aria-controls')).hidden = !on;
    });
    Object.values(resets).flat().forEach(r => r());
    $('#addr').textContent = tab.textContent.toLowerCase();
    if (focus) tab.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => selectTab(t));
    t.addEventListener('keydown', e => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); selectTab(tabs[(i + d + tabs.length) % tabs.length], true); }
    });
  });

  /* ---------- Long-form ---------- */
  const lf = S.longform || [];
  $('#longform').innerHTML = lf.map((v, i) => {
    const st = secs(v.start), en = secs(v.end);
    const seg = st != null && en != null ? `beste stukje · ${dur(en - st)}` : 'beste stukje';
    const full = v.id ? `https://www.youtube.com/watch?v=${esc(v.id)}${st ? '&t=' + st + 's' : ''}` : '';
    return `
    <article class="card${i === 0 ? ' card--feat' : ''}${v.own ? ' card--own' : ''}">
      ${v.own ? '<span class="sticker">Eigen kanaal ✦</span>' : ''}
      <div class="card__vid"><span class="seg">${seg}</span></div>
      <div class="card__body">
        ${v.client ? `<span class="client">${esc(v.client)}</span>` : ''}
        <h3>${esc(v.title)}</h3>
        ${v.note ? `<p>${esc(v.note)}</p>` : ''}
        ${v.own ? '<p class="own-note">↳ van mijn eigen kanaal! <a href="#kanaal">meer daarover</a></p>' : ''}
        ${full ? `<a class="full" href="${full}" target="_blank" rel="noopener">Bekijk de volledige video ↗</a>` : ''}
      </div>
    </article>`;
  }).join('');
  document.querySelectorAll('#longform .card__vid').forEach((box, i) => {
    const v = lf[i];
    resets.long.push(mountVideo(box, { id: v.id, start: secs(v.start), end: secs(v.end), clip: v.clip, title: v.title }));
  });

  /* ---------- Breakdowns ---------- */
  const bd = S.breakdowns || [];
  const fakeTimeline = () => {
    const tracks = [
      ['#6C6CF0', [3, 5, 2, 4, 6, 3]], ['#5AB783', [0, 2, 1, 0, 3, 0, 2, 1]], ['#E0B341', [8, 2, 6, 4]], ['#3BB0C9', [12, 0, 7]],
    ];
    return `<div class="tl-ph">${tracks.map(([c, ws]) => `<div style="--c:${c}">${ws.map((w, j) => `<i class="${j % 2 && c === '#5AB783' ? 'gap' : ''}" style="--w:${w || 1}"></i>`).join('')}</div>`).join('')}<p>hier komt een screenshot van je tijdlijn</p></div>`;
  };
  $('#breakdowns').innerHTML = bd.map(b => `
    <article class="bd__item">
      <div class="bd__head">${b.client ? `<span class="client">${esc(b.client)}</span>` : ''}<h3>${esc(b.title)}</h3>${b.note ? `<p>${esc(b.note)}</p>` : ''}</div>
      <div class="bd__vid" data-k="raw"><span class="bd__lab bd__lab--raw">Ruw</span></div>
      <div class="bd__vid" data-k="final"><span class="bd__lab bd__lab--fin">Final</span></div>
      <div class="bd__tl"><span class="bd__lab">Tijdlijn</span>${b.timeline ? `<img src="${esc(b.timeline)}" alt="Tijdlijn van ${esc(b.title)} in Premiere Pro" loading="lazy">` : fakeTimeline()}</div>
    </article>`).join('');
  document.querySelectorAll('.bd__item').forEach((el, i) => {
    el.querySelectorAll('.bd__vid').forEach(box => {
      const v = bd[i][box.dataset.k] || {};
      resets.break.push(mountVideo(box, { id: v.id, start: secs(v.start), end: secs(v.end), clip: v.clip, title: bd[i].title, empty: box.dataset.k === 'raw' ? 'Ruw materiaal' : 'Eindresultaat' }));
    });
  });

  /* ---------- Shorts ---------- */
  const sh = S.shorts || [];
  const shortsSec = $('#shorts'), feed = $('#shortsFeed');
  shortsSec.style.setProperty('--n', Math.max(sh.length, 1));
  const ico = {
    heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-10-9.3C.3 8.3 2.3 4 6.3 4c2.2 0 3.7 1.3 4.7 2.8C12 5.3 13.5 4 15.7 4c4 0 6 4.3 4.3 7.7C19.5 16.4 12 21 12 21z"/></svg>',
    chat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/></svg>',
    share: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4l8 8-8 8v-5c-6 0-9.5 2-12 6 1-6 4-11 12-12V4z"/></svg>'
  };
  feed.innerHTML = sh.map((v, i) => `
    <div class="short${v.clip ? ' short--clip' : ''}" style="--i:${i}">
      ${v.own ? '<span class="sticker">Eigen kanaal ✦</span>' : ''}
      ${v.clip ? `<button class="snd" aria-label="Geluid aan/uit" aria-pressed="true"><svg viewBox="0 0 9 8" shape-rendering="crispEdges" aria-hidden="true"><path class="spk" d="M0 3h2V2h1V1h1V0h1v8H4V7H3V6H2V5H0z"/><path class="wav" d="M6 2h1v4H6zM8 1h1v6H8z"/><path class="x" d="M6 2h1v1H6zM8 2h1v1H8zM7 3h1v2H7zM6 5h1v1H6zM8 5h1v1H8z"/></svg><span class="snd__on">geluid aan</span><span class="snd__off">gedempt</span><span class="snd__tap">tik voor geluid</span><span class="snd__play">▶ afspelen</span></button>` : ''}
      ${v.info ? `<span class="sr">${esc(v.info)}</span>` : ''}
      ${v.sponsored ? '<span class="spon-tag">#spon · branded</span>' : ''}
      ${v.clip ? '<span class="pause-ico" aria-hidden="true"></span>' : ''}
      <div class="short__ui">
        <p class="cap"><b>${v.own ? '@kostaworks_fdm' : v.sponsored ? '#spon · ' + esc(v.brand || v.client) : '@' + esc((v.client || 'kosta').toLowerCase().replace(/\s+/g, ''))}</b><br>${esc(v.title)}</p>
        <div class="acts"><span>${ico.heart}${esc(v.views || 'Like')}</span><span>${ico.chat}Reageer</span><span>${ico.share}Deel</span></div>
      </div>
    </div>`).join('');
  const shortEls = [...feed.children];
  const shortResets = shortEls.map((el, i) => mountVideo(el, { id: sh[i].id, clip: sh[i].clip, poster: sh[i].poster, title: sh[i].title, tall: true, empty: 'Short volgt', manual: true }));
  // eigen clips: alleen de actieve short speelt (met geluid), en alleen als de sectie in beeld is.
  // Browsers staan geluid pas toe na een klik/tik op de pagina: tot dan speelt hij gedempt.
  let soundOn = true, blocked = false, shortsVisible = false, userPaused = false;
  const syncShortVideos = () => shortEls.forEach((el, i) => {
    const v = el.querySelector('video'); if (!v) return;
    const active = i === Math.max(lastShort, 0);
    el.classList.toggle('paused', userPaused && active);
    const mark = () => { el.classList.toggle('muted', v.muted); el.classList.toggle('blocked', blocked && soundOn); el.querySelector('.snd')?.setAttribute('aria-pressed', !v.muted); };
    v.muted = !soundOn || blocked;
    if (active && shortsVisible && !userPaused) {
      v.play().then(() => { el.classList.remove('needs-tap'); mark(); }).catch(() => {
        if (!v.muted) { blocked = true; v.muted = true; v.play().then(() => { el.classList.remove('needs-tap'); mark(); }).catch(() => el.classList.add('needs-tap')); }
        else el.classList.add('needs-tap');
        mark();
      });
    } else v.pause();
    mark();
  });
  const unlock = () => { if (blocked) { blocked = false; syncShortVideos(); } };
  ['pointerup', 'keydown', 'touchend'].forEach(t => document.addEventListener(t, unlock, { capture: true, passive: true }));
  new IntersectionObserver(es => { shortsVisible = es[0].isIntersecting; syncShortVideos(); }, { threshold: .25 }).observe($('.phone'));
  feed.addEventListener('click', e => {
    const snd = e.target.closest('.snd');
    if (snd) { userPaused = false; if (blocked || snd.closest('.short').classList.contains('needs-tap')) { blocked = false; soundOn = true; } else soundOn = !soundOn; syncShortVideos(); return; }
    const fr = e.target.closest('.short--clip .frame');
    if (fr && !fr.closest('.short').classList.contains('needs-tap')) { userPaused = !userPaused; syncShortVideos(); }
  });
  $('#shortBars').innerHTML = sh.map(() => '<i><b></b></i>').join('');
  const shortBars = [...$('#shortBars').children];
  $('#shortTot').textContent = sh.length;
  const shortNow = $('#shortNow'), shortNum = $('#shortNum'), zoomBtn = $('#shortZoom');
  zoomBtn.addEventListener('click', () => {
    const v = shortEls[Math.max(lastShort, 0)]?.querySelector('video'); if (!v) return;
    blocked = false; userPaused = false; syncShortVideos();
    if (v.requestFullscreen) v.requestFullscreen().catch(() => v.webkitEnterFullscreen?.());
    else v.webkitEnterFullscreen?.();
  });
  // elke vermelding van bijv. "Bright" wordt een link naar hun kanaal (ook in later getoonde tekst)
  const AUTO = Object.entries(S.autoLinks || {}).filter(([, u]) => u).sort((a, b) => b[0].length - a[0].length);
  const autoLink = root => {
    if (!AUTO.length || !root) return;
    const re = new RegExp(`\\b(${AUTO.map(([k]) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\b`, 'g');
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n =>
      n.parentElement.closest('a, button, script, style, .phone__feed, [aria-hidden="true"]') || !re.test(n.data) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(n => {
      const frag = document.createDocumentFragment(); let last = 0; re.lastIndex = 0;
      n.data.replace(re, (m, k, i) => {
        frag.append(n.data.slice(last, i));
        const a = document.createElement('a'); a.href = AUTO.find(([key]) => key === k)[1]; a.target = '_blank'; a.rel = 'noopener'; a.className = 'auto-link'; a.textContent = m; a.setAttribute('aria-label', m + ' op YouTube');
        frag.append(a); last = i + m.length; return m;
      });
      frag.append(n.data.slice(last)); n.replaceWith(frag);
    });
  };
  window.__autoLink = autoLink;
  const showShort = i => {
    const v = sh[i]; if (!v) return;
    shortNow.innerHTML = `${v.client ? `<span class="client${v.own ? ' own' : ''}">${esc(v.client)}</span>` : ''}${v.sponsored ? '<span class="client spon">#spon</span>' : ''}<strong>${esc(v.title)}</strong>${(v.roles || []).length ? `<span class="v">Ik deed: ${v.roles.map(esc).join(' + ').toLowerCase()}</span>` : ''}${v.views ? `<span class="v">${esc(v.views)} views</span>` : ''}`;
    autoLink(shortNow);
    shortNum.textContent = i + 1;
    zoomBtn.hidden = !shortEls[i]?.querySelector('video');
  };

  /* ---------- Eigen kanaal ---------- */
  const ch = S.channel || {};
  if (ch.name) $('#chName').textContent = ch.name;
  if (ch.logo) { const lg = $('#chLogo'); lg.src = ch.logo; lg.hidden = false; }
  if (ch.youtube) {
    const wrap = (el, label) => { const a = document.createElement('a'); a.href = ch.youtube; a.target = '_blank'; a.rel = 'noopener'; a.className = 'ch-link'; a.setAttribute('aria-label', label); el.replaceWith(a); a.append(el); return a; };
    wrap($('#chLogo'), 'Naar mijn YouTube-kanaal ' + (ch.name || '')).classList.add('ch-link--logo');
    wrap($('#chName'), 'Naar mijn YouTube-kanaal');
  }
  $('#chStats').innerHTML = (ch.stats || []).filter(s => s.value).map(s => `<div><dt>${esc(s.label)}</dt><dd>${esc(s.value)}</dd></div>`).join('');
  $('#sponsors').innerHTML = (ch.sponsors || []).map(s => {
    const o = typeof s === 'string' ? { name: s } : s;
    return `<li>${o.url ? `<a href="${esc(o.url)}" target="_blank" rel="noopener" aria-label="Bekijk de video met ${esc(o.name)}">${esc(o.name)}</a>` : esc(o.name)}</li>`;
  }).join('');
  if (!(ch.sponsors || []).length) $('.studio__label').remove();
  $('#chLinks').innerHTML = [['YouTube', ch.youtube], ['Instagram', ch.instagram]].filter(([, u]) => u)
    .map(([n, u]) => `<a class="btn btn--sm" href="${esc(u)}" target="_blank" rel="noopener">${n === 'YouTube' ? 'Bekijk mijn kanaal' : n} ↗</a>`).join('');

  /* ---------- Over mij ---------- */
  $('#passPhoto').innerHTML = S.photo ? `<img src="${esc(S.photo)}" alt="">` : 'jouw<br>pasfoto';
  $('#exp').innerHTML = (S.experience || []).map(j => `
    <div class="ticket">
      <div class="ticket__stub"><b>${esc(j.org)}</b><span>${esc(j.period)}</span></div>
      <div class="ticket__main"><p>${esc(j.role)}</p><ul>${(j.items || []).map(x => `<li${/new york/i.test(x) ? ' class="hot"' : ''}>${/new york/i.test(x) ? '✈ ' : ''}${esc(x)}</li>`).join('')}</ul></div>
    </div>`).join('');
  const abbr = { 'Premiere Pro': 'Pr', 'After Effects': 'Ae', 'Photoshop': 'Ps', 'Lightroom': 'Lr', 'Notion': 'N' };
  const rot = i => `--r:${[-4, 3, -2, 5, -3, 2][i % 6]}deg`;
  let gi = 0;
  const gp = (S.gearPhotos || []).filter(g => g.img);
  if (gp.length) {
    const star = '<svg viewBox="0 0 7 7" shape-rendering="crispEdges" aria-hidden="true"><path d="M3 0h1v2h1v1h2v1H5v1H4v2H3V5H2V4H0V3h2V2h1z"/></svg>';
    const st = $('#gearStage'); st.hidden = false;
    st.innerHTML = `<div class="gear-stage__bar"><span class="dots"><i></i><i></i><i></i></span><p>mijn_gear.exe</p></div>
      <div class="gear-stage__sky" aria-hidden="true">${[...Array(7)].map((_, i) => `<span class="spark s${i}">${star}</span>`).join('')}<i class="orbit"></i></div>
      ${gp.map((g, i) => `<figure class="gear-item gear-item--${esc(g.type || 'item')} g${i}"><div class="gear-float"><img src="${esc(g.img)}" alt="${esc(g.name)}" loading="lazy"></div><i class="gear-shadow"></i><figcaption>${esc(g.name)}</figcaption></figure>`).join('')}`;
  }
  $('#gear').innerHTML = [
    ...(S.cameras || []).map(x => `<li class="cam" style="${rot(gi++)}">📷 ${esc(x)}</li>`),
    ...(S.lenses || []).map(x => `<li class="lens" style="${rot(gi++)}">${esc(x)}</li>`),
    ...(S.software || []).map(x => `<li class="soft" style="${rot(gi++)}"><b>${abbr[x] || esc(x.slice(0, 2))}</b>${esc(x)}</li>`),
  ].join('');

  /* ---------- Contact ---------- */
  const email = S.email || '';
  $('#mailTo').textContent = email;
  const ml = $('#mailLink'); ml.textContent = email; ml.href = 'mailto:' + email;
  $('#mailForm').addEventListener('submit', e => {
    e.preventDefault();
    location.href = `mailto:${email}?subject=${encodeURIComponent($('#mailSubj').value)}&body=${encodeURIComponent($('#mailBody').value)}`;
  });
  if (S.whatsapp) { const wa = $('#wa'); wa.hidden = false; wa.href = 'https://wa.me/' + encodeURIComponent(S.whatsapp); }
  $('#socials').innerHTML = (S.socials || []).filter(s => s.url)
    .map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)} ↗</a></li>`).join('');
  $('#jaar').textContent = new Date().getFullYear();

  /* ---------- Verschijnen bij scrollen ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
  document.querySelectorAll('.card, .bd__item, .ticket, .know li, .studio-wrap, .lanyard, .mailwin').forEach(el => { if (!RM) { el.classList.add('reveal'); io.observe(el); } });

  /* ---------- Scroll: topbar + telefoon ---------- */
  const top = $('.top');
  let vh = innerHeight, lastShort = -1, pin = { top: 0, len: 1 };
  const measure = () => { vh = innerHeight; pin = { top: shortsSec.getBoundingClientRect().top + scrollY, len: Math.max(1, shortsSec.offsetHeight - vh) }; };
  const SPAN = .9;
  const goShort = d => {
    const n = sh.length; if (n < 2) return;
    const k = clamp(Math.max(lastShort, 0) + d, 0, n - 1);
    scrollTo({ top: pin.top + pin.len * SPAN * Math.min(1, (k + .05) / (n - 1)), behavior: RM ? 'auto' : 'smooth' });
  };
  $('#shortPrev').addEventListener('click', () => goShort(-1));
  $('#shortNext').addEventListener('click', () => goShort(1));

  function frame() {
    ticking = false;
    const y = scrollY;
    top.classList.toggle('scrolled', y > 10);
    if (RM || !sh.length) return;
    shortsSec.style.setProperty('--enter', ease(clamp(1 - (pin.top - y) / vh)).toFixed(4));
    const n = sh.length;
    const s = clamp((y - pin.top) / pin.len / SPAN) * (n - 1);
    const k = Math.min(Math.floor(s), n - 1), f = s - k;
    const pos = n > 1 ? k + ease(clamp((f - .3) / .4)) : 0;
    feed.style.setProperty('--pos', pos.toFixed(4));
    const act = Math.round(pos);
    shortBars.forEach((b, i) => b.style.setProperty('--f', i < act ? 1 : i > act ? 0 : (k === act && act < n - 1 ? clamp(f / .3) : 1).toFixed(3)));
    if (act !== lastShort) {
      shortEls.forEach((el, i) => el.classList.toggle('on', i === act));
      if (lastShort >= 0) shortResets[lastShort]();
      userPaused = false; showShort(act); lastShort = act; syncShortVideos();
    }
  }
  let ticking = false;
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  addEventListener('scroll', req, { passive: true });
  const relayout = () => { measure(); lastShort = -1; req(); };
  addEventListener('resize', () => { if (Math.abs(innerHeight - vh) > 150 || !resizeW || innerWidth !== resizeW) { resizeW = innerWidth; relayout(); } });
  let resizeW = innerWidth;
  addEventListener('load', relayout);
  document.fonts?.ready.then(relayout);
  relayout();
  if (RM) { shortEls.forEach(el => el.classList.add('on')); showShort(0); }
  autoLink(document.querySelector('main'));
}
