# Tietovisa

Kevyt tietovisa illanviettoon. Selaimessa pyörivä staattinen sivu:
näytä kysymykset ruudulta, osallistujat kirjoittavat vastaukset tulostettuun
vastauspaperiin, ja oikeat vastaukset käydään lopuksi läpi ruudulta.

**Ei rakennusvaihetta, ei riippuvuuksia.** Pelkkää HTML/CSS/JS.

## Käyttö

1. Avaa `index.html` selaimessa (tai julkaistu osoite GitHub Pagesissa).
2. Valitse peli.
3. Tulosta osallistujille vastauspaperi kortin linkistä *"Tulosta vastauspaperi"*.
4. Klikkaa **Aloita** ja etene kysymyksestä toiseen.

### Ohjaus pelinäkymässä

| Näppäin | Toiminto |
|---|---|
| `→` / `väli` | Seuraava kysymys |
| `←` | Edellinen kysymys |
| `V` | Näytä / piilota oikea vastaus |
| `F` | Koko ruutu |

## Pelit

- **Pankki- ja finanssivisa** – Aktia, Suomen pankkihistoria, alan sääntely ja
  kevyempää rahatietoutta, 30 kysymystä (kiinteä)
- **Arpapeli** – satunnaiset kysymykset, uusi setti joka kierrokselle

Arpapelillä on **siemen** (4-numeroinen luku), joka näkyy aloitusruudussa.
Vastauspaperi arvotaan samalla siemenellä, jotta paperi ja ruutu täsmäävät –
aloitusruudun *"Avaa vastauspaperi"* -linkki hoitaa tämän automaattisesti.

Etusivun alalaidan **Lähteet**-linkki avaa sivun, joka listaa jokaisen
kysymyksen vastauksen ja sen lähteen (`lahteet.html`).

## Kysymysten ja pelien lisääminen

Kaikki sisältö on tiedostossa [`js/data.js`](js/data.js). Muokkaa, tallenna,
päivitä selain. Tiedoston alussa on tarkat mallit jokaiselle kysymystyypille
(`monivalinta`, `avoin`, `jarjesta`) ja pelityypille (kiinteä / arpa).

Lyhyesti – uusi monivalinta lisätään `KYSYMYKSET`-listaan:

```js
{
  id: "uniikki-tunniste",
  aihe: "Aihepiiri",
  tyyppi: "monivalinta",
  kysymys: "Kysymyksen teksti?",
  vaihtoehdot: ["A-vaihtoehto", "B", "C", "D"],
  oikea: 0,               // 0 = ensimmäinen vaihtoehto
  tarkennus: "Näkyy kun vastaus paljastetaan."
}
```

ja peliin viitataan sen `id`:llä `PELIT`-listan `kysymykset`-taulukossa.

## Julkaisu (GitHub Pages)

Repo julkaistaan automaattisesti workflowlla
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml): jokainen push
`main`-haaraan rakentaa ja julkaisee sivun.

**Kertaluontoinen käyttöönotto:** GitHub → repo → *Settings → Pages →
Build and deployment → Source = **GitHub Actions***.

Julkaistu osoite: `https://cyber-sami.github.io/tietovisa/`

## Huom

Repo on julkinen ja sivu on julkinen. Älä laita kysymyksiin mitään
salassa pidettävää – vain julkisesti saatavilla olevaa tietoa.
