/* Etusivu: listaa pelit kortteina. */

(function () {
  var lista = document.getElementById("pelilista");

  window.PELIT.forEach(function (peli) {
    var maara = peli.satunnainen
      ? (peli.maara || 0) + " kysymystä (satunnaiset)"
      : ratkaisePelinKysymykset(peli).length + " kysymystä";

    var li = document.createElement("li");
    li.className = "pelikortti" + (peli.teema ? " teema-" + peli.teema : "");

    var pelilinkki = "peli.html?peli=" + encodeURIComponent(peli.id);
    var paperilinkki = "vastauslomake.html?peli=" + encodeURIComponent(peli.id);

    li.innerHTML =
      '<a class="pelikortti-linkki" href="' + pelilinkki + '">' +
        '<span class="pelikortti-nimi">' + esc(peli.nimi) + '</span>' +
        '<span class="pelikortti-kuvaus">' + esc(peli.kuvaus || "") + '</span>' +
        '<span class="pelikortti-maara">' + esc(maara) + '</span>' +
      '</a>' +
      '<div class="pelikortti-toiminnot">' +
        '<a href="' + pelilinkki + '">Aloita &rarr;</a>' +
        '<a href="' + paperilinkki + '">Tulosta vastauspaperi</a>' +
      '</div>';

    lista.appendChild(li);
  });
})();
