/* ============================================================
   INHOUD VAN DE SITE — hier pas je alles aan.
   YouTube-ID = het stukje na "watch?v=" of na "/shorts/".
   Laat id leeg ('') voor een "binnenkort"-vak.
   ============================================================ */
window.SITE = {
  // Showreel bovenaan (horizontaal)
  showreel: '',

  // Horizontale video's (16:9)
  videos: [
    { id: '', title: 'Project titel', meta: 'Klant · Commercial' },
    { id: '', title: 'Project titel', meta: 'Klant · Muziekvideo' },
    { id: '', title: 'Project titel', meta: 'Klant · YouTube' },
    { id: '', title: 'Project titel', meta: 'Klant · Aftermovie' },
  ],

  // Verticale video's (9:16) — Shorts, Reels, TikToks
  shorts: [
    { id: '', title: 'Short 1' },
    { id: '', title: 'Short 2' },
    { id: '', title: 'Short 3' },
    { id: '', title: 'Short 4' },
  ],

  // Foto's: zet bestanden in de map img/ en vul de naam in, bv. 'img/foto1.jpg'
  photos: [
    { src: '', alt: 'Foto 1' },
    { src: '', alt: 'Foto 2' },
    { src: '', alt: 'Foto 3' },
    { src: '', alt: 'Foto 4' },
    { src: '', alt: 'Foto 5' },
    { src: '', alt: 'Foto 6' },
  ],

  // Software / tools
  tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'CapCut', 'Photoshop'],

  // Contact & socials (laat url leeg om te verbergen)
  email: 'hallo@kostaschriever.nl',
  socials: [
    { name: 'YouTube',   url: '' },
    { name: 'Instagram', url: '' },
    { name: 'TikTok',    url: '' },
    { name: 'LinkedIn',  url: '' },
  ],
};
