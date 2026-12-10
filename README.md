# annatöitä.fi – portfoliosivusto

Henkilökohtainen portfolio- ja CV-sivusto: **https://annatöitä.fi**

## Sivusto
- Pelkkää HTML:ää, CSS:ää ja vähän JavaScriptiä – ei kirjastoja eikä rakennusvaihetta
- Suomen- ja englanninkielinen versio (`/en/`), kielivalitsin ja hreflang-tiedot hakukoneille
- Responsiivinen (mobiilivalikko), tumma teema laitteen asetuksen mukaan
- Ladattava PDF-ansioluettelo suomeksi ja englanniksi, tehdään julkaisun yhteydessä sivun omista tulostustyyleistä Edge headlessilla ([`tyokalut/tee-cv-pdf.ps1`](tyokalut/tee-cv-pdf.ps1)), joten PDF ja sivu pysyvät aina samoina
- Jakokuvat luodaan Pythonilla ja Pillow'lla ([`tyokalut/tee-jakokuvat.py`](tyokalut/tee-jakokuvat.py))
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
- Välimuisti: versioidut tiedostot (`?v=`) vuodeksi, HTML-sivut tarkistetaan aina.

## Tulokset (joulukuu 2026)
- securityheaders.com: **A+**
- Lighthouse: suorituskyky 99–100, saavutettavuus 100, parhaat käytännöt 100, SEO 100

Kirjoitus sivuston rakentamisesta: [Näin rakensin sivustoni](https://annatöitä.fi/nain-rakensin/) · [How I built this site](https://annatöitä.fi/en/how-i-built-this/)
