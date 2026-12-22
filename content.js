/* ============================================================
   INHOUD VAN DE SITE: hier pas je alles aan.

   YouTube-ID = het stukje na "watch?v=" of na "/shorts/".
   Tijden (start/end) schrijf je als '1:23' (minuut:seconde).
   Laat een veld leeg ('') en het wordt verborgen of als
   "volgt" getoond. Vul bij cijfers alleen echte waarden in.
   ============================================================ */
window.SITE = {
  // Je uitgeknipte foto (PNG met transparante achtergrond), bijv. 'img/kosta.png'
  photo: '',

  // SHOWREEL: YouTube-ID en/of een eigen kort mp4-bestand in video/ (speelt zonder geluid)
  showreel: { id: '', file: '' },

  // LONG-FORM: alleen je beste segment. Bezoekers kunnen doorklikken naar de hele video.
  // own: true = video van je eigen kanaal (krijgt een sticker + uitleg).
  longform: [
    { id: '', start: '', end: '', clip: '', title: 'Titel van je trotste video', client: 'Bright', note: 'Waarom je hier trots op bent, in één zin.', own: false },
    { id: '', start: '', end: '', clip: '', title: 'Tweede video', client: 'Bright', note: 'Wat je deed: filmen, editen, script?', own: false },
    { id: '', start: '', end: '', clip: '', title: 'Video van KostaWorks FDM', client: 'KostaWorks FDM', note: 'Eigen kanaal: van idee tot upload alles zelf gedaan.', own: true },
    { id: '', start: '', end: '', clip: '', title: 'Derde video', client: 'Bright', note: '', own: false },
  ],

  // BREAKDOWNS: ruw materiaal naast het eindresultaat, plus een screenshot van je tijdlijn.
  // raw/final: YouTube-ID met start/end, of een kort mp4-bestand (clip) in video/.
  // timeline: screenshot van je Premiere-tijdlijn in img/, bijv. 'img/tijdlijn-1.jpg'
  breakdowns: [
    { title: 'Breakdown 1', client: 'Bright', note: 'Wat je toevoegde: tempo, b-roll, captions, sound design.',
      raw: { id: '', start: '', end: '', clip: '' }, final: { id: '', start: '', end: '', clip: '' }, timeline: '' },
    { title: 'Breakdown 2', client: 'KostaWorks FDM', note: '',
      raw: { id: '', start: '', end: '', clip: '' }, final: { id: '', start: '', end: '', clip: '' }, timeline: '' },
  ],

  // SHORTS / REELS (verticaal). own: true = van je eigen kanaal.
  // clip = eigen mp4 in video/ (speelt in de telefoon), id = YouTube-ID.
  // sponsored + brand + info + roles = info-kaartje als je over de telefoon hovert (op mobiel: i-knopje).
  shorts: [
    {
      clip: 'video/pixel-11-pro.mp4', poster: 'img/pixel-11-pro-poster.jpg', id: '',
      title: 'Pixel 11 Pro: hoe mis je geen mooi moment?', client: 'Pixel 11 Pro', brand: 'Pixel 11 Pro',
      sponsored: true, roles: ['Camerawerk', 'Edit'], views: '', own: false,
      info: 'Gesponsorde video in samenwerking met Pixel 11 Pro. Ik deed het camerawerk en de edit.',
    },
    {
      clip: 'video/huawei-watch-fit-5.mp4', poster: 'img/huawei-watch-fit-5-poster.jpg', id: '',
      title: 'Huawei Watch Fit 5: de smartwatch die wél langer meegaat', client: 'Huawei Watch Fit 5', brand: 'Huawei Watch Fit 5',
      sponsored: true, roles: ['Camerawerk', 'Edit'], views: '', own: false,
      info: 'Gesponsorde video in samenwerking met Huawei Watch Fit 5. Ik deed het camerawerk en de edit.',
    },
    { id: '', title: 'Short van KostaWorks FDM', client: 'KostaWorks FDM', views: '', own: true },
    { id: '', title: 'Short 4', client: 'Bright', views: '', own: false },
  ],

  // EIGEN KANAAL
  // Links die automatisch op elke vermelding van de naam komen
  autoLinks: { 'Bright TV': 'https://www.youtube.com/@BrightNL', Bright: 'https://www.youtube.com/@BrightNL' },

  channel: {
    name: 'KostaWorks FDM',
    logo: 'img/kostaworks-logo.webp',
    youtube: 'https://www.youtube.com/@KostaWorks_FDM',
    instagram: '',          // bijv. 'https://www.instagram.com/kostaworks_fdm'
    stats: [                // alleen echte cijfers; leeg = verborgen
      { value: '', label: 'abonnees' },
      { value: '', label: 'views' },
      { value: '', label: 'video\'s' },
    ],
    sponsors: [
      { name: 'PCBWay', url: 'https://www.youtube.com/watch?v=fbV2GNpJLS4&t=521s' },
      { name: 'Justway', url: 'https://www.youtube.com/watch?v=fbV2GNpJLS4&t=521s' },
      { name: 'Hozo Design', url: 'https://www.youtube.com/watch?v=RxZa1UOjobI' },
      { name: 'Gaahleri', url: 'https://www.youtube.com/watch?v=ZWSD8t4ckfU&t=69s' },
    ],
  },

  // ERVARING
  experience: [
    {
      org: 'Bright', role: 'All-round videograaf & editor (stage)', period: 'ruim 1 jaar · lopend',
      items: ['Bright TV', 'FAST-kanalen', 'YouTube long-form & Shorts'],
    },
  ],

  // GEAR: foto's zweven rond in de "gear"-sectie (PNG/WebP met transparante achtergrond)
  gearPhotos: [
    { img: 'img/gear-zve10ii.webp', name: 'Sony ZV-E10 II', type: 'camera' },
    { img: 'img/gear-16-50.webp', name: 'Sony 16-50mm', type: 'lens' },
  ],
  cameras: [],
  lenses: [],
  software: ['Premiere Pro', 'After Effects', 'Photoshop', 'Lightroom'],

  // CONTACT
  email: 'hallo@kostaschriever.nl',
  whatsapp: '',             // internationaal, zonder + of spaties, bijv. '31612345678'
  socials: [
    { name: 'LinkedIn',  url: '' },
    { name: 'Instagram', url: '' },
    { name: 'YouTube',   url: '' },
  ],
};
