/* Tulostettava vastauspaperi. ?peli=ID (&siemen=NNNN arpapelille).
   ?avaimet=1 näyttää oikeat vastaukset (tarkistajalle). */

(function () {
  var lomake = document.getElementById("lomake");

  var peliId = haeParametri("peli");
  var peli = haePeli(peliId);
  var siemen = parseInt(haeParametri("siemen"), 10) || null;
  var avaimet = haeParametri("avaimet") === "1";

  if (!peli) {
    lomake.innerHTML = '<p>Peliä ei löytynyt: <code>' + esc(peliId || "") + '</code></p>';
    return;
  }

  /* Avainlinkki päälle/pois */
  var avainlinkki = document.getElementById("avainlinkki");
  var url = new URL(window.location.href);
  if (avaimet) {
    url.searchParams.delete("avaimet");
    avainlinkki.textContent = "Piilota tarkistajan avain";
  } else {
    url.searchParams.set("avaimet", "1");
    avainlinkki.textContent = "Näytä tarkistajan avain";
  }
  avainlinkki.href = url.pathname + url.search;

  var kysymykset = ratkaisePelinKysymykset(peli, siemen || 1);

  var rivit = kysymykset.map(function (k, idx) {
    var n = idx + 1;
    var sisalto = "";

    if (k.tyyppi === "monivalinta") {
      sisalto = '<div class="lom-vaihtoehdot">' + k.vaihtoehdot.map(function (v, i) {
        var oikein = avaimet && i === k.oikea;
        return '<span class="lom-ve' + (oikein ? " oikein" : "") + '">' +
                 '<span class="lom-rasti">' + KIRJAIMET[i] + '</span> ' + esc(v) +
               '</span>';
      }).join("") + '</div>';
    } else if (k.tyyppi === "avoin") {
      sisalto = avaimet
        ? '<div class="lom-avain">Vastaus: ' + esc(k.vastaus) + '</div>'
        : '<div class="lom-viiva"></div>';
    } else if (k.tyyppi === "jarjesta") {
      var jarj = avaimet ? k.oikea : k.kohteet;
      sisalto = '<ul class="lom-jarjesta">' + jarj.map(function (v, i) {
        return '<li><span class="lom-numero">' + (avaimet ? (i + 1) + "." : "___") + '</span> ' + esc(v) + '</li>';
      }).join("") + '</ul>';
    }

    return '<li class="lom-rivi">' +
             '<div class="lom-kysymys"><span class="lom-nro">' + n + '.</span> ' + esc(k.kysymys) +
               (k.bonus ? ' <span class="lom-bonus">(bonus)</span>' : '') + '</div>' +
             sisalto +
           '</li>';
  }).join("");

  lomake.innerHTML =
    '<div class="lom-otsikko">' +
      '<h1>Tietovisa – ' + esc(peli.nimi) + (avaimet ? ' <span class="lom-avainmerkki">TARKISTAJAN AVAIN</span>' : '') + '</h1>' +
      (siemen ? '<p class="lom-siemen">Siemen: ' + siemen + '</p>' : '') +
      '<div class="lom-kentat">' +
        '<span>Joukkue / nimi: <span class="lom-tayta"></span></span>' +
        '<span>Pisteet: <span class="lom-tayta lyhyt"></span></span>' +
      '</div>' +
    '</div>' +
    '<ol class="lom-lista">' + rivit + '</ol>' +
    '<p class="lom-alaviite">Merkitkää monivalinnoissa oikea kirjain (A–D). ' +
      'Avoimiin kysymyksiin kirjoittakaa vastaus viivalle. Järjestystehtävissä numeroikaa rivit.</p>';
})();
