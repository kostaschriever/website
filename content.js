/* ============================================================
   INHOUD VAN DE SITE: hier pas je alles aan.
   YouTube-ID = het stukje na "watch?v=" of na "/shorts/".
   Laat een veld leeg ('') en het wordt netjes verborgen
   of als "volgt" getoond.
   ============================================================ */
window.SITE = {
  // Beschikbaarheid (toont een groen bolletje bovenin). Leeg = verbergen.
  availability: 'Beschikbaar vanaf januari',

  // SHOWREEL
  // showreelFile: eigen mp4 in de map video/ (speelt automatisch, zonder geluid, in een loop).
  //               Bijv. 'video/showreel.mp4'. Houd hem kort (15-30 sec) en klein (< 8 MB).
  // showreel:     YouTube-ID van de volledige showreel (knop "Bekijk met geluid").
  showreelFile: '',
  showreel: '',

  // Klanten / kanalen waarvoor je werkte (tekst of logo-bestand in img/)
  clients: [
    { name: 'Klant 1', logo: '' },
    { name: 'Klant 2', logo: '' },
    { name: 'Klant 3', logo: '' },
    { name: 'Klant 4', logo: '' },
    { name: 'Klant 5', logo: '' },
    { name: 'Klant 6', logo: '' },
  ],

  // Kerncijfers. Vul alleen echte cijfers in; laat value leeg om te verbergen.
  stats: [
    { value: '', label: 'views gegenereerd' },
    { value: '', label: 'video\'s gemonteerd' },
    { value: '', label: 'jaar ervaring' },
  ],

  // Horizontale video's (16:9). result = 1 regel resultaat, bijv. '1,2M views · +18% CTR'
  videos: [
    { id: '', title: 'Project titel', client: 'Klant', type: 'Commercial', result: '' },
    { id: '', title: 'Project titel', client: 'Klant', type: 'YouTube', result: '' },
    { id: '', title: 'Project titel', client: 'Klant', type: 'Muziekvideo', result: '' },
    { id: '', title: 'Project titel', client: 'Klant', type: 'Aftermovie', result: '' },
  ],

  // Verticale video's (9:16): Shorts, Reels, TikToks. views = bijv. '850K'
  shorts: [
    { id: '', title: 'Short 1', views: '' },
    { id: '', title: 'Short 2', views: '' },
    { id: '', title: 'Short 3', views: '' },
    { id: '', title: 'Short 4', views: '' },
  ],

  // Diensten & tarieven. price leeg = "Op aanvraag".
  services: [
    { name: 'YouTube long-form', text: 'Montage, pacing, captions, sound design en thumbnail-momenten.', price: '', unit: 'per video' },
    { name: 'Shorts, Reels & TikTok', text: 'Sterke hook in de eerste 2 seconden, snelle cuts, captions en zooms.', price: '', unit: 'per short' },
    { name: 'Ads & campagnes', text: 'Social ads en campagnevideo\'s in alle formaten (16:9, 9:16, 1:1, 4:5).', price: '', unit: 'per project' },
  ],

  // Werkwijze (stappen op de tijdlijn)
  process: [
    { step: 'Intake', text: 'Je stuurt je kanaal of briefing en de ruwe beelden.' },
    { step: 'Eerste versie', text: 'Binnen 48 uur een eerste edit (shorts vaak dezelfde dag).' },
    { step: 'Feedback', text: '2 revisierondes inbegrepen.' },
    { step: 'Oplevering', text: 'Export in alle formaten die je nodig hebt.' },
  ],

  // Foto's: zet bestanden in de map img/ en vul de naam in, bijv. 'img/foto1.jpg'
  // De eerste 5 komen in de zoom-animatie (de 2e is de grote middelste), de rest eronder.
  photos: [
    { src: '', alt: 'Foto 1' },
    { src: '', alt: 'Foto 2' },
    { src: '', alt: 'Foto 3' },
    { src: '', alt: 'Foto 4' },
    { src: '', alt: 'Foto 5' },
  ],

  // Software / tools
  tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'CapCut', 'Photoshop'],

  // Contact
  email: 'hallo@kostaschriever.nl',
  whatsapp: '',         // internationaal, zonder + of spaties, bijv. '31612345678'
  responseTime: 'Reactie binnen 24 uur',
  socials: [
    { name: 'YouTube',   url: '' },
    { name: 'Instagram', url: '' },
    { name: 'TikTok',    url: '' },
    { name: 'LinkedIn',  url: '' },
  ],
};
