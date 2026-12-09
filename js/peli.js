/* Visan pyöritys: aloitusruutu -> kysymykset -> loppuruutu.
   Ohjaus: nuoli oikea / väli = seuraava, nuoli vasen = edellinen,
           V = näytä vastaus, F = koko ruutu. */

(function () {
  var nayttamo = document.getElementById("nayttamo");

  var peliId = haeParametri("peli");
  var peli = haePeli(peliId);

  if (!peli) {
    nayttamo.innerHTML =
      '<div class="kortti keskita">' +
      '<h1>Peliä ei löytynyt</h1>' +
      '<p>Tuntematon peli: <code>' + esc(peliId || "") + '</code></p>' +
      '<p><a class="nappi" href="index.html">Takaisin etusivulle</a></p>' +
      '</div>';
    return;
  }

  if (peli.teema) { document.body.classList.add("teema-" + peli.teema); }

  /* Arpapelille siemen: URL:sta tai arvotaan ja lisätään osoitteeseen,
     jotta sama setti saadaan myös vastauspaperiin. */
  var siemen = null;
  if (peli.satunnainen) {
    var url = new URL(window.location.href);
    siemen = parseInt(url.searchParams.get("siemen"), 10);
    if (!siemen) {
      siemen = luoSiemen();
      url.searchParams.set("siemen", siemen);
      history.replaceState(null, "", url);
    }
  }

  var kysymykset = ratkaisePelinKysymykset(peli, siemen);

  var tila = "alku";     // "alku" | "kysymys" | "loppu"
  var indeksi = 0;
  var paljastettu = false;
  var katselutila = false; // true = vastausten läpikäynti, vastaus aina näkyvissä
  var valittu = {};      // indeksi -> valittu vaihtoehto (vain korostukseen)

  function render() {
    if (tila === "alku") return renderAlku();
    if (tila === "loppu") return renderLoppu();
    if (tila === "vastaukset") return renderVastaukset();
    return renderKysymys();
  }

  function renderAlku() {
    var paperilinkki = "vastauslomake.html?peli=" + encodeURIComponent(peli.id) +
      (siemen ? "&siemen=" + siemen : "");

    nayttamo.innerHTML =
      '<div class="kortti keskita alkukortti">' +
        '<p class="ylatunniste">Tietovisa</p>' +
        '<h1>' + esc(peli.nimi) + '</h1>' +
        '<p class="alku-kuvaus">' + esc(peli.kuvaus || "") + '</p>' +
        '<p class="alku-maara">' + kysymykset.length + ' kysymystä</p>' +
        (siemen ? '<p class="alku-siemen">Vastauspaperin siemen: <strong>' + siemen + '</strong></p>' : '') +
        '<button class="nappi iso" id="aloita">Aloita &rarr;</button>' +
        '<p class="alku-vinkit">' +
          'Jaa vastauspaperit ensin. &nbsp;·&nbsp; ' +
          '<a href="' + paperilinkki + '" target="_blank" rel="noopener">Avaa vastauspaperi</a>' +
        '</p>' +
        '<p class="alku-ohjaus">Ohjaus: &larr; &rarr; tai väli · <kbd>V</kbd> näytä vastaus · <kbd>F</kbd> koko ruutu</p>' +
      '</div>';

    document.getElementById("aloita").addEventListener("click", function () {
      tila = "kysymys";
      katselutila = false;
      indeksi = 0;
      paljastettu = false;
      render();
    });
  }

  function renderKysymys() {
    var k = kysymykset[indeksi];
    var numero = indeksi + 1;
    var yhteensa = kysymykset.length;
    var edistyma = Math.round((numero / yhteensa) * 100);

    var runko = "";

    if (k.tyyppi === "monivalinta") {
      runko = '<ul class="vaihtoehdot">' + k.vaihtoehdot.map(function (v, i) {
        var luokat = ["vaihtoehto"];
        if (valittu[indeksi] === i) luokat.push("valittu");
        if (paljastettu && i === k.oikea) luokat.push("oikein");
        if (paljastettu && valittu[indeksi] === i && i !== k.oikea) luokat.push("vaarin");
        return '<li class="' + luokat.join(" ") + '" data-i="' + i + '">' +
                 '<span class="kirjain">' + KIRJAIMET[i] + '</span>' +
                 '<span class="teksti">' + esc(v) + '</span>' +
               '</li>';
      }).join("") + '</ul>';
    } else if (k.tyyppi === "avoin") {
      runko = '<p class="avoin-ohje">Kirjoittakaa vastaus vastauspaperiin.</p>' +
        (paljastettu
          ? '<p class="avoin-vastaus">Oikea vastaus: <strong>' + esc(k.vastaus) + '</strong></p>'
          : '<p class="avoin-vastaus piilossa">Oikea vastaus piilotettu – paina <kbd>V</kbd></p>');
    } else if (k.tyyppi === "jarjesta") {
      runko = '<ol class="jarjesta-lista">' + k.kohteet.map(function (v) {
        return '<li>' + esc(v) + '</li>';
      }).join("") + '</ol>' +
      (paljastettu
        ? '<div class="jarjesta-oikea"><p>Oikea järjestys:</p><ol>' +
            k.oikea.map(function (v) { return '<li>' + esc(v) + '</li>'; }).join("") +
          '</ol></div>'
        : '<p class="avoin-vastaus piilossa">Oikea järjestys piilotettu – paina <kbd>V</kbd></p>');
    }

    var tarkennus = (paljastettu && k.tarkennus)
      ? '<p class="tarkennus">' + esc(k.tarkennus) + '</p>' : '';

    nayttamo.innerHTML =
      '<div class="kysymysnakyma">' +
        '<div class="edistyma"><span style="width:' + edistyma + '%"></span></div>' +
        '<div class="kysymys-ylapalkki">' +
          '<span class="laskuri">Kysymys ' + numero + ' / ' + yhteensa + '</span>' +
          '<span class="chip">' + esc(k.aihe || "") + '</span>' +
          (k.bonus ? '<span class="chip bonus">Bonus</span>' : '') +
        '</div>' +
        '<h2 class="kysymysteksti">' + esc(k.kysymys) + '</h2>' +
        '<div class="kysymys-runko">' + runko + '</div>' +
        tarkennus +
        '<div class="kysymys-ohjaus">' +
          '<button class="nappi haalea" id="edellinen"' + (indeksi === 0 ? " disabled" : "") + '>&larr; Edellinen</button>' +
          '<button class="nappi haalea korosta" id="paljasta">' + (paljastettu ? "Piilota vastaus" : "Näytä vastaus") + '</button>' +
          '<button class="nappi" id="seuraava">' + (indeksi === yhteensa - 1 ? "Yhteenveto &rarr;" : "Seuraava &rarr;") + '</button>' +
        '</div>' +
        '<a class="poistu" href="index.html">Keskeytä</a>' +
      '</div>';

    var mv = nayttamo.querySelectorAll(".vaihtoehto");
    mv.forEach(function (el) {
      el.addEventListener("click", function () {
        var i = parseInt(el.getAttribute("data-i"), 10);
        valittu[indeksi] = (valittu[indeksi] === i) ? undefined : i;
        render();
      });
    });

    document.getElementById("edellinen").addEventListener("click", edellinen);
    document.getElementById("seuraava").addEventListener("click", seuraava);
    document.getElementById("paljasta").addEventListener("click", function () {
      paljastettu = !paljastettu;
      render();
    });
  }

  function renderLoppu() {
    nayttamo.innerHTML =
      '<div class="kortti keskita">' +
        '<p class="ylatunniste">' + esc(peli.nimi) + '</p>' +
        '<h1>Visa ohi! 🎉</h1>' +
        '<p>Kerätkää vastauspaperit ja käykää oikeat vastaukset läpi.</p>' +
        '<div class="loppu-napit">' +
          '<button class="nappi" id="kaikki">Kaikki vastaukset yhdellä sivulla</button>' +
          '<button class="nappi haalea" id="alusta">Käy vastaukset läpi yksitellen</button>' +
          '<a class="nappi haalea" href="index.html">Takaisin etusivulle</a>' +
        '</div>' +
      '</div>';

    document.getElementById("kaikki").addEventListener("click", function () {
      tila = "vastaukset";
      render();
    });
    document.getElementById("alusta").addEventListener("click", function () {
      tila = "kysymys";
      katselutila = true;
      indeksi = 0;
      paljastettu = true;
      render();
    });
  }

  function renderVastaukset() {
    var rivit = kysymykset.map(function (k, i) {
      var vastaus;
      if (k.tyyppi === "monivalinta") vastaus = k.vaihtoehdot[k.oikea];
      else if (k.tyyppi === "avoin") vastaus = k.vastaus;
      else if (k.tyyppi === "jarjesta") vastaus = k.oikea.join(" → ");
      else vastaus = "";

      return '<li class="kv-rivi">' +
          '<div class="kv-ylapalkki">' +
            '<span class="kv-nro">' + (i + 1) + '</span>' +
            '<span class="chip">' + esc(k.aihe || "") + '</span>' +
            (k.bonus ? '<span class="chip bonus">Bonus</span>' : '') +
          '</div>' +
          '<p class="kv-kysymys">' + esc(k.kysymys) + '</p>' +
          '<p class="kv-vastaus">' + esc(vastaus) + '</p>' +
          (k.tarkennus ? '<p class="kv-tarkennus">' + esc(k.tarkennus) + '</p>' : '') +
        '</li>';
    }).join("");

    nayttamo.innerHTML =
      '<div class="kortti kaikkivastaukset">' +
        '<p class="ylatunniste">' + esc(peli.nimi) + '</p>' +
        '<h1>Kaikki vastaukset</h1>' +
        '<ol class="kv-lista">' + rivit + '</ol>' +
        '<div class="loppu-napit">' +
          '<button class="nappi haalea" id="takaisin">&larr; Takaisin</button>' +
          '<a class="nappi haalea" href="index.html">Etusivulle</a>' +
        '</div>' +
      '</div>';

    document.getElementById("takaisin").addEventListener("click", function () {
      tila = "loppu";
      render();
    });
  }

  function edellinen() {
    if (indeksi > 0) {
      indeksi--;
      paljastettu = katselutila;
      render();
    }
  }

  function seuraava() {
    if (indeksi < kysymykset.length - 1) {
      indeksi++;
      paljastettu = katselutila;
      render();
    } else {
      tila = "loppu";
      render();
    }
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "f" || e.key === "F") {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen();
      else document.exitFullscreen();
      return;
    }
    if (tila === "alku") {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "Enter") {
        tila = "kysymys"; indeksi = 0; paljastettu = false; render();
      }
      return;
    }
    if (tila !== "kysymys") return;
    if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); seuraava(); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); edellinen(); }
    else if (e.key === "v" || e.key === "V") { paljastettu = !paljastettu; render(); }
  });

  render();
})();
