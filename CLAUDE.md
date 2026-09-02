# CLAUDE.md

Ohjeet Claude Codelle tässä repossa. Uusi sessio: lue tämä ensin.

## Mikä tämä on

Kevyt **suomenkielinen tietovisa** illanviettoon, ~25 osallistujaa.
Selaimessa pyörivä staattinen sivu: kysymykset näytetään valkokankaalta/telkkarista,
osallistujat kirjoittavat vastaukset tulostettuun vastauspaperiin, oikeat vastaukset
käydään läpi ruudulta lopuksi.

- **Repo:** https://github.com/cyber-sami/tietovisa (julkinen)
- **Live:** https://cyber-sami.github.io/tietovisa/
- Alkuperäinen speksi: Notion-sivu "Tietovisa" (WhatsApp-keskustelu, 1.9.2026).

## Periaatteet

- **Ei build-vaihetta, ei frameworkkeja.** Pelkkä HTML/CSS/vanilla JS (ES5-tyylinen, `var`, `function`). Ainoa ulkoinen riippuvuus: Montserrat Google Fontsista (linkki `<head>`:ssä, degradoituu system-fonttiin).
- **Ulkoasu:** inspiroitu Aktian juhlavuoden ilmeestä – lähes musta lämmin tausta, kevyt typografia, kultaiset aksentit ja kultainen aaltonauha (`img/aalto.svg`, taustana `body::after` tummilla sivuilla). Kaikki värit CSS-muuttujina `style.css`:n `:root`-lohkossa (`--kulta`, `--kulta-liuku`, `--tausta`…). Pidä uudet elementit samassa hengessä.
- **Kaikki käyttöliittymäteksti suomeksi.** Muuttujat ja funktiot myös suomeksi (`ratkaisePelinKysymykset`, `haeKysymys`, `paljastettu`…).
- Data ladataan tavallisina `<script>`-tiedostoina (ei `fetch`), jotta sivu toimii myös suoraan `file://`-avauksella.
- Repo ja sivu ovat julkisia — **vain julkisesti saatavilla olevaa tietoa** kysymyksiin, ei mitään sisäistä.

## Tiedostot

| Tiedosto | Rooli |
|---|---|
| `index.html` + `js/etusivu.js` | Etusivu: listaa pelit `PELIT`-taulukosta kortteina |
| `peli.html` + `js/peli.js` | Pelinäkymä: aloitusruutu → kysymykset → loppu → "kaikki vastaukset yhdellä sivulla". Näppäinohjaus, vastauksen paljastus, koko ruutu |
| `vastauslomake.html` + `js/vastauslomake.js` | Tulostettava vastauspaperi (`window.print()`). `?avaimet=1` = tarkistajan avain |
| `lahteet.html` + `js/lahteet.js` | Lähdesivu: listaa jokaisen kysymyksen vastauksen ja lähteen (`lahde` / `lahdeUrl`). Linkki etusivun alalaidassa |
| `js/data.js` | **Sisältö: kysymyspankki (`KYSYMYKSET`) + pelit (`PELIT`).** Tätä muokataan useimmiten |
| `js/yhteinen.js` | Apufunktiot: parametrit, kysymysten haku, siemennetty arvonta (mulberry32), sekoitus |
| `css/style.css` | Kaikki tyylit. Tumma kulta/musta-teema ruudulle; `@media print` pitää vastauspaperin mustavalkoisena |
| `img/aalto.svg` | Koristeellinen kultainen aaltonauha, käytetään taustakuvana |
| `.github/workflows/deploy.yml` | Julkaisee Pagesiin jokaisella push:lla `main`iin |

## Kysymyksen / pelin lisääminen

Muokkaa **vain `js/data.js`**. Tiedoston alussa on kommentteina täydelliset mallit
kaikille tyypeille. Lyhyesti:

**Kysymystyypit:** `monivalinta` (`vaihtoehdot` + `oikea`-indeksi), `avoin` (`vastaus`),
`jarjesta` (`kohteet` näytetään, `oikea` on oikea järjestys).
Jokaisella kysymyksellä uniikki `id` (pikkukirjaimin, ei ääkkösiä). `aihe` näkyy chippinä,
`tarkennus` näkyy kun vastaus paljastetaan, `bonus: true` merkitsee bonuskysymyksen.
`lahde` (ja valinnainen `lahdeUrl`) näkyy `lahteet.html`-sivulla – lisää se uusiin kysymyksiin.

**Pelit `PELIT`-listassa:**
- Kiinteä peli: `kysymykset: [...]` = lista kysymysten `id`:itä halutussa järjestyksessä.
- Arpapeli: `satunnainen: true`, `maara: N`. Valinta on siemennetty (URL-parametri `siemen`),
  joten pelinäkymä ja vastauspaperi saadaan täsmäämään.

Nykyiset pelit: **"Pankki- ja finanssivisa"** (`id: pankkivisa`, 30 kys.) ja **"Arpapeli"** (`id: arpa`).

## Testaus

Ei testiframeworkkia. Muutoksen jälkeen aja tämä – tarkistaa syntaksin, että pelien
kysymys-id:t löytyvät, ettei duplikaatteja ole, ja että arvonta on deterministinen:

```bash
node --check js/data.js
node -e '
global.window = global; const fs = require("fs");
eval(fs.readFileSync("./js/data.js","utf8"));
eval(fs.readFileSync("./js/yhteinen.js","utf8"));
let bad = 0; const seen = new Set();
for (const k of window.KYSYMYKSET) { if (seen.has(k.id)) { console.log("DUP-ID", k.id); bad++; } seen.add(k.id); }
for (const p of window.PELIT) {
  if (p.satunnainen) continue;
  const s = new Set();
  for (const id of p.kysymykset) {
    if (!haeKysymys(id)) { console.log("MISSING", p.id, id); bad++; }
    if (s.has(id)) { console.log("DUP-IN-GAME", p.id, id); bad++; }
    s.add(id);
  }
}
const a = ratkaisePelinKysymykset(haePeli("arpa"), 42).map(k=>k.id).join(",");
const b = ratkaisePelinKysymykset(haePeli("arpa"), 42).map(k=>k.id).join(",");
console.log("determinismi:", a===b ? "OK" : "FAIL");
console.log("kysymyksiä:", window.KYSYMYKSET.length, bad===0 ? "OK" : "VIRHEITÄ "+bad);
'
```

Visuaalinen tarkistus: `python3 -m http.server` ja avaa `http://localhost:8000/`.

## Julkaisu

Push `main`iin → GitHub Actions (`deploy.yml`) → GitHub Pages. Kestää ~1–2 min.
Ei muuta tarvita; "Source = GitHub Actions" on jo asetettu repon asetuksissa.

Git-committiviestit suomeksi, kuten olemassa oleva historia.

## Sisällölliset huomiot (tarkista ajoittain)

- `asuntolaina-jarjestys`: markkinaosuudet muuttuvat vuosittain; kysymys on merkitty
  suuntaa-antavaksi ja loppupää voi heittää. Tarkistaja voi antaa osapisteitä.
- Aikaan sidotut faktat (esim. riskivaliokunnan puheenjohtaja, OmaSp:n uutisvuosi)
  kannattaa varmistaa ennen jokaista tapahtumaa.
