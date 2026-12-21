# kostaschriever.nl

Statische portfoliosite (video editor), gehost via GitHub Pages. Geen build-stap: gewoon HTML, CSS en JS.

## Inhoud aanpassen
Bijna alles staat in **`content.js`**:
- **Showreel:** `showreelFile` (eigen mp4 in `video/`, speelt automatisch zonder geluid) en/of `showreel` (YouTube-ID).
- **Video's / Shorts:** vul bij `id` het YouTube-ID in (het stukje na `watch?v=` of na `/shorts/`). Optioneel `result` en `views`.
- **Klanten, cijfers, diensten & tarieven, werkwijze, foto's, tools, contact, WhatsApp, socials.**
- Lege velden worden verborgen of als "volgt" getoond. Vul bij cijfers en resultaten alleen echte waarden in.

Teksten zoals de intro en "Over mij" staan in `index.html`.
Foto's gaan in `img/`. Een portret met de naam `img/portret.jpg` verschijnt vanzelf bij "Over mij".

## Lokaal bekijken
```bash
python3 -m http.server 8000
```
Open daarna http://localhost:8000 (dubbelklikken op index.html werkt niet voor de lettertypes).

## Animaties
- Vaste Premiere-tijdlijn onderin: toont de scroll-voortgang als timecode; klikken of slepen spoelt door de pagina.
- Hero: de showreel groeit tot schermvullend.
- Werk: clips schuiven langs de afspeelkop, met een rustpunt op elke clip.
- Shorts: swipen door een telefoon, met voortgangsbalkjes, likes en hartjes.
- Foto's: zoomen uit van één foto naar een raster.
- Bij "verminderde beweging" in het besturingssysteem staan alle animaties uit.

Lettertypes: Inter en Instrument Serif, lokaal gehost (SIL Open Font License).

## GitHub Pages aanzetten
Repo → Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`.
Custom domain: `kostaschriever.nl` (staat al in `CNAME`). Vink daarna **Enforce HTTPS** aan.

## DNS bij Strato
Domeinen → Domeinbeheer → tandwiel bij kostaschriever.nl → DNS-instellingen.

A-records (hoofddomein):
```
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```
AAAA-records (optioneel, IPv6):
```
2606:50c0:8000::153
2606:50c0:8001::153
2606:50c0:8002::153
2606:50c0:8003::153
```
`www`: maak subdomein `www` aan en zet een CNAME naar `kostaschriever.github.io`.

DNS-wijzigingen kunnen tot 24 uur duren.
