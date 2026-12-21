{
  const S = window.SITE || {};
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (RM) document.documentElement.classList.add('rm');
  const $ = s => document.querySelector(s);
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const FPS = 25, TOTAL = 2 * 60 * FPS; // de hele pagina = een sequence van 2 minuten
  const pad = n => String(n).padStart(2, '0');
  const tc = f => { f = Math.round(f); return [Math.floor(f / FPS / 3600), Math.floor(f / FPS / 60) % 60, Math.floor(f / FPS) % 60, f % FPS].map(pad).join(':'); };
  const ph = (label, i) => `<div class="placeholder"><b>${label}</b><span>${tc((i || 0) * 371)}</span></div>`;
  const ytThumb = (id, tall) => `https://i.ytimg.com/vi/${esc(id)}/${tall ? 'oardefault' : 'maxresdefault'}.jpg`;
  const ytEmbed = id => `https://www.youtube-nocookie.com/embed/${esc(id)}?autoplay=1&rel=0&playsinline=1`;

  /* ---------- Video: thumbnail eerst, speler na klik ---------- */
  function mountVideo(el, id, title, i) {
    const frame = document.createElement('div');
    frame.className = 'frame';
    el.prepend(frame);
    const draw = () => {
      if (!id) { frame.innerHTML = ph('Media volgt', i); return; }
      frame.innerHTML = `<img src="${ytThumb(id, el.classList.contains('video--tall'))}" alt="" loading="lazy"><button aria-label="Speel ${esc(title)}"></button>`;
      frame.querySelector('img').addEventListener('error', function () { this.src = `https://i.ytimg.com/vi/${esc(id)}/hqdefault.jpg`; }, { once: true });
      frame.querySelector('button').addEventListener('click', () => {
        frame.innerHTML = `<iframe src="${ytEmbed(id)}" title="${esc(title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
      });
    };
    draw();
    return () => { if (frame.querySelector('iframe')) draw(); };
  }

  /* ---------- Tekst in woorden splitsen ---------- */
  document.querySelectorAll('.fill').forEach(el => {
    const words = el.textContent.trim().split(/\s+/);
    el.style.setProperty('--n', words.length);
    el.innerHTML = words.map((w, i) => `<span class="w" style="--i:${i}">${esc(w)}</span>`).join(' ');
  });

  /* ---------- Beschikbaarheid ---------- */
  if (S.availability) { const a = $('#avail'); a.hidden = false; a.querySelector('span').textContent = S.availability; }

  /* ---------- Showreel ---------- */
  const reelMedia = $('#reelMedia'), reelSound = $('#reelSound');
  if (S.showreelFile) {
    reelMedia.innerHTML = `<video src="${esc(S.showreelFile)}" autoplay muted loop playsinline preload="metadata"></video>`;
    if (S.showreel) {
      reelSound.hidden = false;
      reelSound.addEventListener('click', () => {
        reelMedia.innerHTML = `<iframe src="${ytEmbed(S.showreel)}" title="Showreel" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
        reelSound.hidden = true;
      });
    }
  } else if (S.showreel) {
    const f = document.createElement('div'); f.className = 'video video--wide'; reelMedia.append(f); mountVideo(f, S.showreel, 'Showreel');
    f.querySelector('.frame').style.borderRadius = 0;
  } else {
    reelMedia.innerHTML = ph('Showreel volgt');
  }

  /* ---------- Klanten + cijfers ---------- */
  const clientHtml = (S.clients || []).map(c => c.logo ? `<img src="${esc(c.logo)}" alt="${esc(c.name)}">` : `<span>${esc(c.name)}</span>`).join('');
  $('#clients').innerHTML = clientHtml + clientHtml.replace(/<(img|span)/g, '<$1 aria-hidden="true"');
  if (!(S.clients || []).length) $('.proof .eyebrow').remove(), $('.marquee').remove();
  $('#stats').innerHTML = (S.stats || []).filter(s => s.value).map(s => `<div><dt>${esc(s.label)}</dt><dd>${esc(s.value)}</dd></div>`).join('');

  /* ---------- Werk: tijdlijn ---------- */
  const vids = S.videos || [];
  const work = $('#werk'), track = $('#workTrack'), workMeta = $('#workMeta'), workTc = $('#workTc');
  work.style.setProperty('--n', Math.max(vids.length, 1));
  const bars = n => Array.from({ length: n }, () => `<i style="--lvl:${(.12 + rnd() * .88).toFixed(2)};--d:${rnd().toFixed(2)}"></i>`).join('');
  track.innerHTML = vids.map((v, i) => `
    <div class="tcol">
      <div class="ruler"><span>${tc(i * 15 * FPS)}</span></div>
      <div class="t2">T · ${esc(v.title)}</div>
      <figure class="video video--wide clip"><div class="clip__name">${esc((v.client || 'project').toLowerCase().replace(/\s+/g, '_'))}_${pad(i + 1)}.mp4</div></figure>
      <div class="wave">${bars(64)}</div>
    </div>`).join('');
  const cols = [...track.children];
  const workResets = [...track.querySelectorAll('.clip')].map((fig, i) => mountVideo(fig, vids[i].id, vids[i].title, i));
  const showWorkMeta = i => {
    const v = vids[i]; if (!v) return;
    workMeta.innerHTML = `<strong>${esc(v.title)}</strong><span>${esc([v.client, v.type].filter(Boolean).join(' · '))}</span>${v.result ? `<span class="res">${esc(v.result)}</span>` : ''}`;
  };

  /* ---------- Shorts ---------- */
  const sh = S.shorts || [];
  const shortsSec = $('#shorts'), feed = $('#shortsFeed'), shortsBg = $('#shortsBg');
  shortsSec.style.setProperty('--n', Math.max(sh.length, 1));
  const ico = {
    heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-10-9.3C.3 8.3 2.3 4 6.3 4c2.2 0 3.7 1.3 4.7 2.8C12 5.3 13.5 4 15.7 4c4 0 6 4.3 4.3 7.7C19.5 16.4 12 21 12 21z"/></svg>',
    chat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/></svg>',
    share: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4l8 8-8 8v-5c-6 0-9.5 2-12 6 1-6 4-11 12-12V4z"/></svg>'
  };
  feed.innerHTML = sh.map((v, i) => `
    <div class="short" style="--i:${i}">
      <figure class="video video--tall"></figure>
      <div class="short__ui">
        <p class="cap"><b>@kostaschriever</b><br>${esc(v.title)}</p>
        <div class="acts"><span>${ico.heart}${esc(v.views || 'Like')}</span><span>${ico.chat}Reageer</span><span>${ico.share}Deel</span></div>
      </div>
    </div>`).join('');
  const shortEls = [...feed.children];
  const shortResets = shortEls.map((el, i) => mountVideo(el.querySelector('figure'), sh[i].id, sh[i].title, i + 7));
  $('#shortBars').innerHTML = sh.map(() => '<i><b></b></i>').join('');
  const shortBars = [...$('#shortBars').children];
  $('#shortsList').innerHTML = sh.map(v => `<li>${esc(v.title)}</li>`).join('');
  const shortLis = [...$('#shortsList').children];
  $('#shortTot').textContent = pad(sh.length);
  const shortNum = $('#shortNum'), shortViews = $('#shortViews'), hearts = $('#hearts');
  function burst() {
    if (RM) return;
    for (let i = 0; i < 6; i++) {
      const h = document.createElement('i');
      h.style.cssText = `--x:${(rnd() * 60 - 30).toFixed(0)}px;--r:${(rnd() * 40 - 20).toFixed(0)}deg;animation-delay:${i * 90}ms`;
      hearts.append(h); setTimeout(() => h.remove(), 2400);
    }
  }
  // naar een bepaalde short scrollen (pijltjes)
  const SPAN = .88; // deel van de pin waarin de shorts/clips wisselen; daarna rust + uitfaden
  const goShort = d => {
    const n = sh.length; if (n < 2) return;
    const k = clamp(lastShort + d, 0, n - 1);
    const top = shortsSec.offsetTop, len = shortsSec.offsetHeight - vh;
    scrollTo({ top: top + len * SPAN * Math.min(1, (k + .1) / (n - 1)), behavior: RM ? 'auto' : 'smooth' });
  };
  $('#shortPrev').addEventListener('click', () => goShort(-1));
  $('#shortNext').addEventListener('click', () => goShort(1));

  /* ---------- Over mij ---------- */
  const portrait = $('.ph img'), test = new Image();
  test.onload = () => { portrait.src = portrait.dataset.src; portrait.nextElementSibling?.remove(); };
  test.src = portrait.dataset.src;
  const tools = $('#tools');
  tools.innerHTML = (S.tools || []).map((t, i) => `<li style="--i:${i}">${esc(t)}</li>`).join('');

  /* ---------- Werkwijze ---------- */
  const proc = S.process || [];
  const stepsEl = $('#steps');
  stepsEl.style.setProperty('--k', proc.length);
  stepsEl.innerHTML = proc.map((p, i) => `<div class="step"><div class="step__bar">${pad(i + 1)}_${esc(p.step.toLowerCase().replace(/\s+/g, '_'))}.mp4</div><div class="step__body"><strong>${esc(p.step)}</strong><p>${esc(p.text)}</p></div></div>`).join('');
  const stepEls = [...stepsEl.children], steps = $('.steps');
  const services = $('#services');
  services.innerHTML = (S.services || []).map((s, i) => `<article class="service" style="--i:${i}"><h3>${esc(s.name)}</h3><p>${esc(s.text)}</p><p class="price">${s.price ? `vanaf <b>${esc(s.price)}</b> ${esc(s.unit)}` : 'Prijs op aanvraag'}</p></article>`).join('');

  // tools + diensten verschijnen als ze in beeld komen
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
  [tools, services].forEach(el => io.observe(el));

  /* ---------- Foto's ---------- */
  const lb = $('#lightbox');
  let lbReturn = null;
  const photoFig = (p, i) => p.src
    ? `<figure><img src="${esc(p.src)}" alt="${esc(p.alt)}" loading="lazy"><button aria-label="Vergroot: ${esc(p.alt)}"></button></figure>`
    : `<figure>${ph('Foto volgt', i + 3)}</figure>`;
  const photos = S.photos || [];
  const pgrid = $('#pgrid');
  pgrid.innerHTML = photos.slice(0, 5).map(photoFig).join('');
  $('#photosMore').innerHTML = photos.slice(5).map((p, i) => photoFig(p, i + 5)).join('');
  const closeLb = () => { lb.hidden = true; lbReturn?.focus(); };
  document.addEventListener('click', e => {
    const b = e.target.closest('.pgrid button, .photos-more button');
    if (!b) return;
    const img = b.previousElementSibling;
    lb.querySelector('img').src = img.src; lb.querySelector('img').alt = img.alt;
    lbReturn = b; lb.hidden = false; lb.querySelector('button').focus();
  });
  lb.addEventListener('click', closeLb);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !lb.hidden) closeLb(); });

  /* ---------- Contact ---------- */
  const mail = $('#mail'); mail.textContent = S.email || ''; mail.href = 'mailto:' + (S.email || '');
  if (S.whatsapp) { const wa = $('#wa'); wa.hidden = false; wa.href = 'https://wa.me/' + encodeURIComponent(S.whatsapp); }
  $('#resp').textContent = S.responseTime || '';
  $('#socials').innerHTML = (S.socials || []).map(s => s.url
    ? `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)} ↗</a></li>`
    : `<li><a>${esc(s.name)}</a></li>`).join('');
  $('#jaar').textContent = new Date().getFullYear();

  /* ---------- Vaste tijdlijn onderin ---------- */
  const seqSections = [['intro', '#top'], ['werk', '#werk'], ['shorts', '#shorts'], ['over_mij', '#over'], ['werkwijze', '#werkwijze'], ['fotos', '#fotos'], ['contact', '#contact']];
  const seq = $('#seq'), seqV = $('#seqV'), seqA = $('#seqA'), seqTracks = $('#seqTracks');
  const tcEls = [...document.querySelectorAll('[data-tc]')];
  let seqClips = [], docMax = 1, vh = innerHeight, vw = innerWidth;
  function layoutSeq() {
    docMax = Math.max(1, document.documentElement.scrollHeight - vh);
    // start van elke sectie in "scroll-positie", zodat clipgrenzen precies met de afspeelkop kloppen
    const starts = seqSections.map(([, s]) => clamp(($(s).getBoundingClientRect().top + scrollY) / docMax));
    starts[0] = 0;
    const tw = seqTracks.clientWidth;
    const spans = starts.map((s, i) => [s, (starts[i + 1] ?? 1) - s]);
    seqV.innerHTML = seqSections.map(([n], i) => `<b class="${spans[i][1] * tw < 52 ? 'tiny' : ''}" style="left:${spans[i][0] * 100}%;width:calc(${spans[i][1] * 100}% - 2px)">${n}.mp4</b>`).join('');
    seqA.innerHTML = spans.map(([l, w]) => `<i style="left:${l * 100}%;width:calc(${w * 100}% - 2px)"></i>`).join('');
    seqClips = [...seqV.children].map((el, i) => [el, starts[i]]);
  }
  let scrubbing = false;
  const scrubTo = p => scrollTo({ top: clamp(p) * docMax, behavior: 'instant' });
  const scrub = e => { const r = seqTracks.getBoundingClientRect(); scrubTo((e.clientX - r.left) / r.width); };
  seqTracks.addEventListener('pointerdown', e => { scrubbing = true; seqTracks.setPointerCapture(e.pointerId); scrub(e); });
  seqTracks.addEventListener('pointermove', e => scrubbing && scrub(e));
  seqTracks.addEventListener('pointerup', () => scrubbing = false);
  seqTracks.addEventListener('keydown', e => {
    const d = { ArrowRight: .04, ArrowLeft: -.04, PageDown: .15, PageUp: -.15, Home: -1, End: 1 }[e.key];
    if (d === undefined) return;
    e.preventDefault(); scrubTo(scrollY / docMax + d);
  });

  /* ---------- Scroll-motor: eerst alles meten, dan alles schrijven ---------- */
  const progEls = [...document.querySelectorAll('[data-prog]')];
  const hero = $('#top'), photosSec = $('#fotos');
  let photoM = null, lastShort = -1, lastCol = -1, lastSeq = -1, lastStep = -1;
  let pins = {};
  function measure() {
    const top = el => el.getBoundingClientRect().top + scrollY;
    pins = {};
    for (const [k, el] of [['hero', hero], ['work', work], ['shorts', shortsSec], ['photos', photosSec]]) pins[k] = { top: top(el), len: Math.max(1, el.offsetHeight - vh) };
    const b = pgrid.children[1];
    if (b) {
      const s0 = Math.max(vw / b.offsetWidth, vh / b.offsetHeight) * 1.02;
      pgrid.style.transformOrigin = `${b.offsetLeft + b.offsetWidth / 2}px ${b.offsetTop + b.offsetHeight / 2}px`;
      photoM = { s0, dx: pgrid.offsetWidth / 2 - (b.offsetLeft + b.offsetWidth / 2), dy: pgrid.offsetHeight / 2 - (b.offsetTop + b.offsetHeight / 2) };
    }
  }
  const pp = k => clamp((scrollY - pins[k].top) / pins[k].len);
  const stepped = (p, n) => { // zachte "rust" op elk item
    const s = clamp(p / SPAN) * (n - 1), k = Math.min(Math.floor(s), n - 1), f = s - k;
    return { pos: k + ease(clamp((f - .3) / .4)), k, f };
  };

  function frame() {
    ticking = false;
    // ---- lezen ----
    const y = scrollY;
    const gp = clamp(y / docMax);
    const progs = progEls.map(el => { const r = el.getBoundingClientRect(); return clamp((vh * .92 - r.top) / (vh * .5 + r.height * .6)); });
    const stepsR = steps.getBoundingClientRect();
    const shortsTop = shortsSec.getBoundingClientRect().top;
    const trackDist = (cols[0]?.offsetWidth || 0) + parseFloat(getComputedStyle(track).columnGap || 0);

    // ---- schrijven ----
    seq.style.setProperty('--p', gp);
    seq.style.setProperty('--show', y > vh * .25 ? 1 : 0);
    seqTracks.setAttribute('aria-valuenow', Math.round(gp * 100));
    const t = tc(gp * TOTAL);
    tcEls.forEach(el => el.textContent = t);
    let cur = 0; seqClips.forEach(([, s], i) => { if (gp + .001 >= s) cur = i; });
    if (cur !== lastSeq) { seqClips.forEach(([el], i) => el.classList.toggle('on', i === cur)); lastSeq = cur; }

    if (RM) return;

    hero.style.setProperty('--e', ease(clamp(pp('hero') * 1.12)).toFixed(4));
    progEls.forEach((el, i) => el.style.setProperty('--p', progs[i].toFixed(4)));

    // werk
    const wp = pp('work'), n = cols.length;
    if (n) {
      const { pos } = stepped(wp, n);
      track.style.transform = `translate3d(${(-pos * trackDist).toFixed(1)}px,0,0)`;
      work.style.setProperty('--out', clamp((wp - .93) / .07).toFixed(3));
      workTc.textContent = tc(pos * 15 * FPS);
      const ci = Math.round(pos);
      if (ci !== lastCol) {
        cols.forEach((c, i) => c.classList.toggle('on', i === ci));
        if (lastCol >= 0) workResets[lastCol]();
        showWorkMeta(ci); lastCol = ci;
      }
    }

    // shorts
    shortsSec.style.setProperty('--enter', ease(clamp(1 - shortsTop / vh)).toFixed(4));
    const m = sh.length;
    if (m) {
      const sp = pp('shorts');
      const { pos, k, f } = stepped(sp, m);
      feed.style.setProperty('--pos', pos.toFixed(4));
      shortsSec.style.setProperty('--out', clamp((sp - .93) / .07).toFixed(3));
      const act = Math.round(pos);
      shortBars.forEach((b, i) => b.style.setProperty('--f', i < act ? 1 : i > act ? 0 : (k === act && act < m - 1 ? clamp(f / .3) : 1).toFixed(3)));
      if (act !== lastShort) {
        shortEls.forEach((el, i) => el.classList.toggle('on', i === act));
        shortLis.forEach((el, i) => el.classList.toggle('on', i === act));
        if (lastShort >= 0) { shortResets[lastShort](); burst(); }
        shortNum.textContent = pad(act + 1);
        shortViews.innerHTML = sh[act].views ? `<b>${esc(sh[act].views)}</b> views` : '';
        shortsBg.innerHTML = sh[act].id ? `<img src="${ytThumb(sh[act].id, true)}" alt="">` : '';
        lastShort = act;
      }
    }

    // werkwijze: afspeelkop loopt door de stappen
    const sp2 = clamp((vh * .75 - stepsR.top) / (vh * .45));
    steps.style.setProperty('--sp', sp2.toFixed(4));
    const si = Math.min(stepEls.length - 1, Math.floor(sp2 * stepEls.length - .0001));
    if (si !== lastStep) { stepEls.forEach((el, i) => el.classList.toggle('on', i <= si && sp2 > 0)); lastStep = si; }

    // foto's
    if (photoM) {
      const e = ease(clamp(pp('photos') * 1.2));
      photosSec.style.setProperty('--e', e.toFixed(4));
      const k2 = 1 - e;
      pgrid.style.transform = e >= 1 ? 'none' : `translate3d(${(photoM.dx * k2).toFixed(1)}px,${(photoM.dy * k2).toFixed(1)}px,0) scale(${(1 + (photoM.s0 - 1) * k2).toFixed(4)})`;
    }
  }

  let ticking = false;
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  addEventListener('scroll', req, { passive: true });
  const relayout = () => { vh = innerHeight; vw = innerWidth; layoutSeq(); measure(); lastCol = lastShort = lastSeq = lastStep = -1; req(); };
  // iOS: de adresbalk verandert de hoogte tijdens scrollen; alleen opnieuw opbouwen bij echte resize
  addEventListener('resize', () => { if (innerWidth !== vw || Math.abs(innerHeight - vh) > 150) relayout(); });
  addEventListener('load', relayout);
  document.fonts?.ready.then(relayout);
  relayout();
  if (RM) {
    hero.style.setProperty('--e', 1); photosSec.style.setProperty('--e', 1);
    progEls.forEach(el => el.style.setProperty('--p', 1)); steps.style.setProperty('--sp', 1);
    shortEls.forEach(el => el.classList.add('on')); cols.forEach(c => c.classList.add('on')); stepEls.forEach(el => el.classList.add('on'));
    showWorkMeta(0);
  }
}
