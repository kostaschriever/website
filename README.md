# kostaschriever.nl

Statische portfoliosite (video editor), gehost via GitHub Pages. Geen build-stap: gewoon HTML, CSS en JS.

## Inhoud aanpassen
Bijna alles staat in **`content.js`**:
- **Foto:** `photo` = uitgeknipte PNG van jezelf (transparante achtergrond), bijv. `img/kosta.png`.
- **Showreel:** YouTube-ID en/of een kort eigen mp4-bestand in `video/` (speelt automatisch zonder geluid).
- **Long-form:** per video het YouTube-ID plus `start` en `end` van je beste stukje (bijv. `'2:10'` en `'2:55'`). Bezoekers zien alleen dat stukje en kunnen doorklikken naar de hele video. Optioneel `clip`: een kort mp4-bestand dat stil afspeelt als het in beeld komt. `own: true` = video van je eigen kanaal.
- **Shorts:** YouTube-ID's van je Shorts, met `own: true` voor je eigen kanaal.
- **Eigen kanaal, ervaring, gear, contact.** Vul bij cijfers alleen echte waarden in; lege velden worden verborgen.

Teksten (intro, "Over mij", "Ik snap YouTube") staan in `index.html`.

## Lokaal bekijken
```bash
python3 -m http.server 8000
```
Open daarna http://localhost:8000.

Lettertypes: Poppins, Inter en Caveat, lokaal gehost (SIL Open Font License).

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
