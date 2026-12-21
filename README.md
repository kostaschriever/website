# kostaschriever.nl

Statische portfoliosite, gehost via GitHub Pages.

## Video toevoegen
In `index.html` een `<figure>` kopiëren en `data-id` vervangen door het YouTube-ID:
- Horizontaal (16:9): class `video video--wide`
- Verticaal / Shorts (9:16): class `video video--tall`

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
`www`: maak subdomein `www` aan en zet een CNAME naar `<jouw-github-gebruikersnaam>.github.io`.

DNS-wijzigingen kunnen tot 24 uur duren.
