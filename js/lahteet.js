/* Lähteet-sivu: listaa jokaisen kysymyksen vastauksen ja sen lähteen.
   Ladataan data.js:n ja yhteinen.js:n jälkeen. */

(function () {
  var lista = document.getElementById("lahdelista");
  if (!lista) return;

  window.KYSYMYKSET.forEach(function (k) {
    var li = document.createElement("li");
    li.className = "lahde-rivi";

    var lahdeHtml;
    if (k.lahde && k.lahdeUrl) {
      lahdeHtml =
        '<a href="' + esc(k.lahdeUrl) + '" target="_blank" rel="noopener noreferrer">' +
        esc(k.lahde) + "</a>";
    } else if (k.lahde) {
      lahdeHtml = esc(k.lahde);
    } else {
      lahdeHtml = '<span class="lahde-puuttuu">Yleistieto – ei erillistä lähdettä</span>';
    }

    li.innerHTML =
      '<div class="lahde-ylapalkki">' +
        '<span class="chip">' + esc(k.aihe || "Kysymys") + "</span>" +
        (k.bonus ? '<span class="chip bonus">Bonus</span>' : "") +
      "</div>" +
      '<p class="lahde-kysymys">' + esc(k.kysymys) + "</p>" +
      '<p class="lahde-vastaus"><span>Vastaus</span>' + esc(muotoileVastaus(k)) + "</p>" +
      '<p class="lahde-lahde"><span>Lähde</span>' + lahdeHtml + "</p>";

    lista.appendChild(li);
  });

  function muotoileVastaus(k) {
    if (k.tyyppi === "monivalinta") return k.vaihtoehdot[k.oikea];
    if (k.tyyppi === "avoin") return k.vastaus;
    if (k.tyyppi === "jarjesta") return k.oikea.join(" → ");
    return "";
  }
})();
