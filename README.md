# kostaschriever.nl

Statische portfoliosite, gehost via GitHub Pages.

## Inhoud aanpassen
- **Video's, Shorts, foto's, tools, e-mail en socials:** allemaal in `content.js`.
  Vul bij `id` het YouTube-ID in (het stukje na `watch?v=` of na `/shorts/`).
- **Teksten** (intro, over mij): in `index.html`.
- **Foto's:** zet ze in de map `img/`. Een portretfoto met de naam `img/portret.jpg` verschijnt vanzelf bij "Over mij".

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
