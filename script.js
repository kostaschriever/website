(function () {
  var S = window.SITE || {};
  function esc(s) { return String(s || '').replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }

  // Video: eerst thumbnail, speler laadt pas na klik (sneller en privacyvriendelijker)
  function mountVideo(el, id, title) {
    var frame = document.createElement('div');
    frame.className = 'frame';
    el.prepend(frame);
    if (!id) { frame.innerHTML = '<div class="placeholder">Video volgt</div>'; return; }
    var tall = el.classList.contains('video--tall');
    var thumb = 'https://i.ytimg.com/vi/' + id + (tall ? '/oardefault.jpg' : '/maxresdefault.jpg');
    frame.innerHTML = '<img src="' + thumb + '" alt="" loading="lazy">' +
      '<button aria-label="Speel ' + esc(title) + '"></button>';
    // fallback als de grote thumbnail niet bestaat
    frame.querySelector('img').addEventListener('error', function () { this.src = 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg'; }, { once: true });
    frame.querySelector('button').addEventListener('click', function () {
      frame.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1" title="' +
        esc(title) + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
    });
  }

  function videoCard(v, kind) {
    var fig = document.createElement('figure');
    fig.className = 'video video--' + kind + ' reveal';
    fig.innerHTML = '<figcaption class="caption"><strong>' + esc(v.title) + '</strong>' +
      (v.meta ? '<span>' + esc(v.meta) + '</span>' : '') + '</figcaption>';
    mountVideo(fig, v.id, v.title);
    return fig;
  }

  var sr = document.querySelector('.showreel');
  mountVideo(sr, S.showreel, 'Showreel');

  var vids = document.getElementById('videos');
  (S.videos || []).forEach(function (v) { vids.appendChild(videoCard(v, 'wide')); });

  var shorts = document.getElementById('shortsGrid');
  (S.shorts || []).forEach(function (v) { shorts.appendChild(videoCard(v, 'tall')); });

  // Foto's + lightbox
  var photos = document.getElementById('photos');
  var lb = document.getElementById('lightbox');
  (S.photos || []).forEach(function (p) {
    var fig = document.createElement('figure');
    fig.className = 'reveal';
    if (!p.src) {
      fig.classList.add('empty');
      fig.innerHTML = '<div class="placeholder">Foto volgt</div>';
    } else {
      fig.innerHTML = '<img src="' + esc(p.src) + '" alt="' + esc(p.alt) + '" loading="lazy">';
      fig.addEventListener('click', function () {
        lb.querySelector('img').src = p.src;
        lb.querySelector('img').alt = p.alt || '';
        lb.hidden = false;
      });
    }
    photos.appendChild(fig);
  });
  function closeLb() { lb.hidden = true; }
  lb.addEventListener('click', closeLb);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLb(); });

  // Portretfoto: alleen tonen als hij bestaat
  var portrait = document.querySelector('.about__photo img');
  var test = new Image();
  test.onload = function () { portrait.src = portrait.dataset.src; portrait.nextElementSibling.remove(); };
  test.src = portrait.dataset.src;

  // Tools
  var tools = document.getElementById('tools');
  (S.tools || []).forEach(function (t) { var li = document.createElement('li'); li.textContent = t; tools.appendChild(li); });

  // Contact
  var mail = document.getElementById('mail');
  mail.textContent = S.email || '';
  mail.href = 'mailto:' + (S.email || '');
  var soc = document.getElementById('socials');
  (S.socials || []).filter(function (s) { return s.url; }).forEach(function (s) {
    var li = document.createElement('li');
    li.innerHTML = '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.name) + ' ↗</a>';
    soc.appendChild(li);
  });
  if (!soc.children.length) {
    (S.socials || []).forEach(function (s) {
      var li = document.createElement('li');
      li.innerHTML = '<a href="#contact" aria-disabled="true">' + esc(s.name) + '</a>';
      soc.appendChild(li);
    });
  }

  // Fade-in bij scrollen
  document.querySelectorAll('.section__head, .about, .contact .big').forEach(function (el) { el.classList.add('reveal'); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  document.getElementById('jaar').textContent = new Date().getFullYear();
})();
