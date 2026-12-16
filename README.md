# hallitusammattilainen.fi

Staattinen sivusto (GitHub Pages, oma domain CNAME-tiedostolla). Yhteyslomake: Formspree-lomake `mppdpgab` (index.html `data-endpoint`), viestit Mikon Gmailiin ja Formspreen arkistoon.

- `sivu.js`: kehysesto ja sähköpostiosoitteen kokoaminen (osoitetta ei kirjoiteta HTML:ään).
- `lomake.js`: lomakkeen tarkistukset, piilokenttä ja aikatarkistus.
- `kavijat.js`: GoatCounterin count.v4.js muuttamattomana omana kopiona (ISC-lisenssi).
- CSP on sivujen meta-tagissa: ei inline-skriptejä, `style`-määritteitä eikä ulkoisia skriptejä.
- `_headers`: täydet HTTP-otsakkeet Cloudflare Pagesille. GitHub Pages ei käytä tiedostoa.
