/* Yhteiset apufunktiot kaikille sivuille. Ladataan data.js:n jälkeen. */

window.KIRJAIMET = ["A", "B", "C", "D", "E", "F", "G", "H"];

/* Hae URL-parametri, esim. ?peli=pankkivisa -> haeParametri("peli") */
function haeParametri(nimi) {
  return new URLSearchParams(window.location.search).get(nimi);
}

/* Yksittäinen kysymys id:n perusteella */
function haeKysymys(id) {
  return window.KYSYMYKSET.find(function (k) { return k.id === id; });
}

/* Peli id:n perusteella */
function haePeli(id) {
  return window.PELIT.find(function (p) { return p.id === id; });
}

/* Deterministinen satunnaislukugeneraattori (mulberry32).
   Samalla siemenellä sama jono -> ruutu ja vastauspaperi täsmäävät. */
function luoArpoja(siemen) {
  var t = siemen >>> 0;
  return function () {
    t += 0x6D2B79F5;
    var r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

/* Sekoita taulukko (Fisher–Yates). arpoja = luoArpoja(...) tai Math.random */
function sekoita(taulukko, arpoja) {
  var rnd = arpoja || Math.random;
  var a = taulukko.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(rnd() * (i + 1));
    var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
  }
  return a;
}

/* Ratkaise pelin kysymyslista valmiiksi kysymysolioiksi.
   Arpapelille annetaan siemen, jotta valinta on toistettavissa. */
function ratkaisePelinKysymykset(peli, siemen) {
  if (!peli) return [];

  if (peli.satunnainen) {
    var poissa = peli.poissa || [];
    var ehdokkaat = window.KYSYMYKSET.filter(function (k) {
      return poissa.indexOf(k.id) === -1;
    });
    var arpoja = luoArpoja(typeof siemen === "number" ? siemen : 1);
    var maara = Math.min(peli.maara || ehdokkaat.length, ehdokkaat.length);
    return sekoita(ehdokkaat, arpoja).slice(0, maara);
  }

  var lista = [];
  (peli.kysymykset || []).forEach(function (id) {
    var k = haeKysymys(id);
    if (k) lista.push(k);
    else console.warn("Tuntematon kysymyksen id pelissä " + peli.id + ": " + id);
  });
  return lista;
}

/* Luo satunnainen 4-numeroinen siemen arpapelille */
function luoSiemen() {
  return 1000 + Math.floor(Math.random() * 9000);
}

/* Tarkista onko annettu järjestys oikein (jarjesta-tyyppi) */
function jarjestysOikein(kysymys, jarjestys) {
  if (!jarjestys || jarjestys.length !== kysymys.oikea.length) return false;
  return kysymys.oikea.every(function (v, i) { return jarjestys[i] === v; });
}

/* HTML-escape tekstinä näytettäville merkkijonoille */
function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
