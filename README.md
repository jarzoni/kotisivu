# annatöitä.fi – portfoliosivusto

Henkilökohtainen portfolio- ja CV-sivusto: **https://annatöitä.fi**

## Sivusto
- Pelkkää HTML:ää, CSS:ää ja vähän JavaScriptiä – ei kirjastoja eikä rakennusvaihetta
- Responsiivinen (mobiilivalikko), tumma teema laitteen asetuksen mukaan
- Ladattava PDF-ansioluettelo, joka tehdään julkaisun yhteydessä sivun omista tulostustyyleistä (Edge headless), joten PDF ja sivu pysyvät aina samoina
- Jakokuva ja Open Graph -tiedot linkin esikatseluun (LinkedIn, WhatsApp ym.), schema.org-henkilötiedot hakukoneille, robots.txt ja sivukartta
- Oma 404-sivu
- Saavutettavuus: semanttinen HTML, näppäimistönavigointi ja "siirry sisältöön" -linkki

## Ylläpito ja tietoturva
```
Kävijä ──HTTPS──> Cloudflare ──Cloudflare Tunnel──> Azure VM (Ubuntu 24.04) ──> nginx (127.0.0.1)
```
- **Ei avoimia portteja internetiin.** Sivu julkaistaan Cloudflare Tunnelin kautta, joten palvelimen palomuuri estää kaiken saapuvan liikenteen.
- **Hallinta vain Tailscale-VPN:n kautta** (SSH-avaimella, salasanakirjautuminen pois).
- **nginx** ([`palvelin/nginx.conf`](palvelin/nginx.conf)): tietoturvaotsakkeet (CSP, HSTS, nosniff, kehysesto), ei hakemistolistausta, piilotiedostot estetty, vain GET/HEAD.
- DNS ja HTTPS-varmenne Cloudflaressa, automaattiset tietoturvapäivitykset palvelimella.
