// Toont eerst alleen de thumbnail; de YouTube-speler laadt pas na een klik (sneller, privacyvriendelijker).
document.querySelectorAll('.video').forEach(function (el) {
  var id = el.dataset.id;
  var frame = document.createElement('div');
  frame.className = 'frame';
  el.prepend(frame);

  if (!id || id === 'VIDEO_ID') {
    frame.innerHTML = '<div class="placeholder">Video volgt</div>';
    return;
  }

  var title = (el.querySelector('figcaption') || {}).textContent || 'Video';
  frame.innerHTML =
    '<img src="https://i.ytimg.com/vi/' + id + '/hqdefault.jpg" alt="" loading="lazy">' +
    '<button aria-label="Speel ' + title + '"></button>';

  frame.querySelector('button').addEventListener('click', function () {
    frame.innerHTML =
      '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0" title="' + title + '"' +
      ' allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
  });
});

document.getElementById('jaar').textContent = new Date().getFullYear();
