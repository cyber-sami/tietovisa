/* =========================================================================
   TIETOVISA – kysymyspankki ja pelit
   =========================================================================

   Tätä tiedostoa muokkaamalla lisäät kysymyksiä ja pelejä.
   Ei tarvita mitään käännöstyökaluja: muokkaa, tallenna, päivitä selain.

   -------------------------------------------------------------------------
   KYSYMYKSEN LISÄÄMINEN
   -------------------------------------------------------------------------
   Lisää uusi olio KYSYMYKSET-listaan. Jokaisella kysymyksellä on oltava
   uniikki "id" (pikkukirjaimin, ilman ääkkösiä). Tuetut tyypit:

   1) "monivalinta"
      {
        id: "esimerkki-mv",
        aihe: "Yleistieto",                 // näkyy pikku "chippinä"
        tyyppi: "monivalinta",
        kysymys: "Mikä on Suomen pääkaupunki?",
        vaihtoehdot: ["Espoo", "Helsinki", "Tampere", "Turku"],
        oikea: 1,                           // vaihtoehtojen numerointi alkaa 0:sta
        tarkennus: "Vapaaehtoinen lisätieto, näkyy kun vastaus paljastetaan."
      }

   2) "avoin"  (kirjoitetaan vastauspaperiin)
      {
        id: "esimerkki-avoin",
        aihe: "Historia",
        tyyppi: "avoin",
        kysymys: "Minä vuonna Suomi itsenäistyi?",
        vastaus: "1917",
        bonus: true,                        // vapaaehtoinen: merkitsee bonuskysymyksen
        tarkennus: "..."
      }

   3) "jarjesta"  (laita oikeaan järjestykseen)
      {
        id: "esimerkki-jarjesta",
        aihe: "Maantieto",
        tyyppi: "jarjesta",
        kysymys: "Järjestä kaupungit väkiluvun mukaan suurimmasta pienimpään.",
        kohteet: ["Helsinki", "Espoo", "Tampere", "Vantaa"],   // näytetään näin
        oikea:   ["Helsinki", "Espoo", "Tampere", "Vantaa"]    // oikea järjestys
      }

   Kaikille tyypeille valinnaiset kentät:
     tarkennus  - lisätieto, näkyy kun vastaus paljastetaan
     bonus      - true merkitsee bonuskysymyksen
     lahde      - vastauksen lähteen nimi (näkyy lahteet.html-sivulla)
     lahdeUrl   - vapaaehtoinen linkki lähteeseen (tekee lahteesta linkin)

   -------------------------------------------------------------------------
   PELIN LISÄÄMINEN
   -------------------------------------------------------------------------
   Lisää olio PELIT-listaan.

   Kiinteä peli (aina samat kysymykset, aina samassa järjestyksessä):
      {
        id: "oma-peli",
        nimi: "Oma peli",
        kuvaus: "Lyhyt kuvaus.",
        kysymykset: ["esimerkki-mv", "esimerkki-avoin"]   // kysymysten id:t
      }

   Valinnainen "teema": "joulu" antaa pelille joulun värit (pelinäkymä + etusivun kortti).

   Arpapeli (satunnaiset kysymykset joka kierrokselle):
      {
        id: "arpa",
        nimi: "Arpapeli",
        kuvaus: "Satunnaiset kysymykset.",
        satunnainen: true,
        maara: 12,                 // montako kysymystä arvotaan
        poissa: ["esimerkki-mv"]   // vapaaehtoinen: jätä nämä id:t pois arvonnasta
      }
   ========================================================================= */

window.KYSYMYKSET = [

  /* ---------- Aktia & Suomen pankkimaailma ---------- */

  {
    id: "aktia-alkuperainen-nimi",
    aihe: "Aktia",
    tyyppi: "monivalinta",
    kysymys: "Millä nimellä Aktian vanhin edeltäjä perustettiin 1820-luvulla?",
    vaihtoehdot: [
      "Helsingfors Stads Sparbanks Inrättning",
      "Suomen Yhdyspankki",
      "Kansallis-Osake-Pankki",
      "Postisäästöpankki"
    ],
    oikea: 0,
    tarkennus: "Helsingin kaupungin säästöpankki – Suomen ensimmäinen säästöpankki. Aktia juontaa juurensa tähän.",
    lahde: "Wikipedia: Aktia",
    lahdeUrl: "https://fi.wikipedia.org/wiki/Aktia-pankki"
  },
  {
    id: "aktia-eka-tallettaja",
    aihe: "Aktia",
    tyyppi: "avoin",
    kysymys: "Aktian edeltäjän ensimmäinen tallettaja huhtikuussa 1826 oli kalastajan tytär. Mikä oli hänen nimensä?",
    vastaus: "Sophia Albertina Schelin",
    bonus: true,
    tarkennus: "Pankki avasi ovensa 8.4.1826, ja kalastajantytär Sophia Albertina Schelin talletti säästötilille numero 1 kuusitoista šillinkiä.",
    lahde: "Wikipedia: Aktia-pankki",
    lahdeUrl: "https://fi.wikipedia.org/wiki/Aktia-pankki"
  },
  {
    id: "aktia-porssi",
    aihe: "Aktia",
    tyyppi: "monivalinta",
    kysymys: "Minä vuonna Aktian osake listautui Helsingin pörssiin?",
    vaihtoehdot: ["2005", "2009", "2013", "2016"],
    oikea: 1,
    tarkennus: "Aktia on ollut pörssilistattu vuodesta 2009.",
    lahde: "Wikipedia: Aktia",
    lahdeUrl: "https://fi.wikipedia.org/wiki/Aktia-pankki"
  },
  {
    id: "aktia-paakonttori",
    aihe: "Aktia",
    tyyppi: "monivalinta",
    kysymys: "Missä kaupungissa sijaitsee Aktian pääkonttori?",
    vaihtoehdot: ["Turku", "Vaasa", "Helsinki", "Porvoo"],
    oikea: 2,
    tarkennus: "Aktian pääkonttori on Helsingissä.",
    lahde: "Aktia – Tietoa Aktiasta",
    lahdeUrl: "https://www.aktia.fi/fi/tietoa-aktiasta"
  },
  {
    id: "aktia-riskivaliokunta",
    aihe: "Aktia",
    tyyppi: "avoin",
    kysymys: "Kuka toimii Aktian hallituksen riskivaliokunnan puheenjohtajana?",
    vastaus: "Maria Jerhamre Engström",
    tarkennus: "Maria Jerhamre Engström on Aktian hallituksen jäsen ja riskivaliokunnan puheenjohtaja.",
    lahde: "Aktia – Hallinnointi: hallituksen valiokunnat (tarkista vuosittain)",
    lahdeUrl: "https://www.aktia.fi/fi/tietoa-aktiasta/hallinnointi"
  },
  {
    id: "oma-sp-ongelmat",
    aihe: "Pankkiala",
    tyyppi: "monivalinta",
    kysymys: "Minä vuonna Oma Säästöpankin tilinpäätös- ja arvostusongelmat nousivat laajaan julkisuuteen?",
    vaihtoehdot: ["2021", "2022", "2023", "2024"],
    oikea: 3,
    tarkennus: "Ongelmat nousivat julkisuuteen 2024, ja ne johtivat muun muassa johdon vaihdoksiin.",
    lahde: "Wikipedia: Oma Säästöpankki; talousmedian uutisointi 2024",
    lahdeUrl: "https://fi.wikipedia.org/wiki/Oma_Säästöpankki"
  },
  {
    id: "asuntolaina-jarjestys",
    aihe: "Pankkiala",
    tyyppi: "jarjesta",
    kysymys: "Järjestä toimijat Suomen asuntoluottojen markkinaosuuden mukaan suurimmasta pienimpään (suuntaa-antava).",
    kohteet: ["Aktia", "Danske Bank", "Nordea", "OP", "S-Pankki", "Ålandsbanken"],
    oikea: ["OP", "Nordea", "Danske Bank", "S-Pankki", "Aktia", "Ålandsbanken"],
    tarkennus: "OP on selvästi suurin (~40 % asuntoluottokannasta), Nordea toinen. Loppupää vaihtelee vuosittain – tarkastaja voi antaa osapisteitä lähelle osuneista.",
    lahde: "Finanssiala ry – pankkien markkinaosuudet (suuntaa-antava, muuttuu vuosittain)",
    lahdeUrl: "https://www.finanssiala.fi"
  },
  {
    id: "eka-pankkiautomaatti",
    aihe: "Pankkihistoria",
    tyyppi: "monivalinta",
    kysymys: "Minä vuonna Suomessa otettiin käyttöön ensimmäinen reaaliaikainen (”on line”) pankkiautomaatti?",
    vaihtoehdot: ["1975", "1978", "1980", "1985"],
    oikea: 1,
    tarkennus: "Suomen Yhdyspankki avasi ensimmäisen reaaliaikaisen MiniSYP-automaatin Tampereella 4.5.1978.",
    lahde: "Wikipedia: Pankkiautomaatti",
    lahdeUrl: "https://fi.wikipedia.org/wiki/Pankkiautomaatti"
  },
  {
    id: "eka-verkkopankki",
    aihe: "Pankkihistoria",
    tyyppi: "monivalinta",
    kysymys: "Milloin ensimmäiset verkkopankkipalvelut otettiin Suomessa käyttöön?",
    vaihtoehdot: ["1982", "1989", "1996", "2001"],
    oikea: 0,
    tarkennus: "Suomen Yhdyspankki tarjosi yritysasiakkaille sähköisen pankkiyhteyden jo 1982 – yhtenä maailman ensimmäisistä. Kuluttajille palvelut yleistyivät 1980-luvun kuluessa.",
    lahde: "Wikipedia: Verkkopankki",
    lahdeUrl: "https://fi.wikipedia.org/wiki/Verkkopankki"
  },
  {
    id: "suomen-pankki-perustettu",
    aihe: "Pankkihistoria",
    tyyppi: "monivalinta",
    kysymys: "Minä vuonna Suomen Pankki perustettiin?",
    vaihtoehdot: ["1811", "1860", "1906", "1917"],
    oikea: 0,
    tarkennus: "Suomen Pankki perustettiin 1811, jo ennen Suomen itsenäistymistä. Se on yksi maailman vanhimmista keskuspankeista.",
    lahde: "Suomen Pankki – Suomen Pankin historia",
    lahdeUrl: "https://www.suomenpankki.fi"
  },

  /* ---------- Finanssiala, sääntely ja yleissivistys ---------- */

  {
    id: "gdpr-sakko",
    aihe: "Sääntely",
    tyyppi: "monivalinta",
    kysymys: "Mikä on suurin GDPR:n perusteella määrättävä hallinnollinen sakko?",
    vaihtoehdot: [
      "10 milj. € tai 2 % liikevaihdosta",
      "20 milj. € tai 4 % liikevaihdosta",
      "40 milj. € tai 5 % liikevaihdosta",
      "100 milj. € tai 10 % liikevaihdosta"
    ],
    oikea: 1,
    tarkennus: "Ylempi taso: 20 milj. € tai 4 % konsernin maailmanlaajuisesta vuosiliikevaihdosta – kumpi on suurempi.",
    lahde: "Yleinen tietosuoja-asetus (EU) 2016/679, 83 artikla",
    lahdeUrl: "https://eur-lex.europa.eu/eli/reg/2016/679/oj"
  },
  {
    id: "operatiiviset-tappiot",
    aihe: "Riskienhallinta",
    tyyppi: "monivalinta",
    kysymys: "Mikä on yleisin syy finanssialan operatiivisille tappioille maailmanlaajuisesti?",
    vaihtoehdot: [
      "Luonnonkatastrofit",
      "Kyberhyökkäykset",
      "Prosessi- ja inhimilliset virheet",
      "Luottotappiot"
    ],
    oikea: 2,
    tarkennus: "Luottotappiot ovat luottoriskiä, eivät operatiivista riskiä. Valtaosa operatiivisista tappiotapahtumista liittyy prosesseihin ja inhimillisiin virheisiin.",
    lahde: "Baselin pankkivalvontakomitea (BIS) – operatiivisen riskin tappioluokat",
    lahdeUrl: "https://www.bis.org/bcbs/"
  },
  {
    id: "vanhin-keskuspankki",
    aihe: "Finanssihistoria",
    tyyppi: "monivalinta",
    kysymys: "Mikä on maailman vanhin edelleen toimiva keskuspankki?",
    vaihtoehdot: ["Bank of England", "Sveriges Riksbank", "Banque de France", "Suomen Pankki"],
    oikea: 1,
    tarkennus: "Sveriges Riksbank perustettiin 1668. Bank of England 1694, Suomen Pankki 1811.",
    lahde: "Sveriges Riksbank – About the Riksbank / history",
    lahdeUrl: "https://www.riksbank.se"
  },
  {
    id: "basel-pilarit",
    aihe: "Sääntely",
    tyyppi: "monivalinta",
    kysymys: "Mikä näistä EI kuulu Basel-kehikon kolmeen pilariin?",
    vaihtoehdot: ["Pääomavaatimukset", "Markkinakuri", "Viranomaisvalvonta", "Kuluttajansuoja"],
    oikea: 3,
    tarkennus: "Kolme pilaria: 1) vähimmäispääomavaatimukset, 2) valvojan arvio, 3) markkinakuri ja julkistaminen.",
    lahde: "Baselin pankkivalvontakomitea (BIS) – Basel-kehikon kolme pilaria",
    lahdeUrl: "https://www.bis.org/bcbs/"
  },
  {
    id: "sepa-lyhenne",
    aihe: "Maksaminen",
    tyyppi: "monivalinta",
    kysymys: "Mitä lyhenne SEPA tarkoittaa?",
    vaihtoehdot: [
      "Single Euro Payments Area",
      "Secure European Payment Authority",
      "System for European Personal Accounts",
      "Standard Electronic Payment Agreement"
    ],
    oikea: 0,
    tarkennus: "Yhtenäinen euromaksualue.",
    lahde: "Euroopan keskuspankki – SEPA (yhtenäinen euromaksualue)",
    lahdeUrl: "https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html"
  },
  {
    id: "euro-kateinen",
    aihe: "Raha",
    tyyppi: "monivalinta",
    kysymys: "Minä vuonna euro otettiin käyttöön käteisenä (setelit ja kolikot) Suomessa?",
    vaihtoehdot: ["1999", "2000", "2002", "2004"],
    oikea: 2,
    tarkennus: "Eurokäteinen tuli käyttöön 1.1.2002. Tilivaluuttana euro oli jo 1999.",
    lahde: "Suomen Pankki / EKP – euron käyttöönotto",
    lahdeUrl: "https://www.suomenpankki.fi"
  },
  {
    id: "talletussuoja",
    aihe: "Sääntely",
    tyyppi: "monivalinta",
    kysymys: "Kuinka suuri on tallettajan talletussuoja suomalaisessa pankissa (tallettajaa ja pankkia kohti)?",
    vaihtoehdot: ["20 000 €", "50 000 €", "100 000 €", "Rajaton"],
    oikea: 2,
    tarkennus: "EU-tasoinen talletussuoja on 100 000 € tallettajaa ja pankkia kohti.",
    lahde: "Rahoitusvakausvirasto – talletussuoja",
    lahdeUrl: "https://rvv.fi/talletussuoja"
  },
  {
    id: "iban-pituus",
    aihe: "Maksaminen",
    tyyppi: "monivalinta",
    kysymys: "Montako merkkiä suomalaisessa IBAN-tilinumerossa on?",
    vaihtoehdot: ["14", "16", "18", "20"],
    oikea: 2,
    tarkennus: "Suomalainen IBAN on 18 merkkiä: FI + 16 numeroa.",
    lahde: "Finanssiala ry / ISO 13616 – IBAN-tilinumeron rakenne",
    lahdeUrl: "https://www.finanssiala.fi"
  },
  {
    id: "ekp-sijainti",
    aihe: "Finanssiala",
    tyyppi: "monivalinta",
    kysymys: "Missä kaupungissa Euroopan keskuspankin (EKP) pääkonttori sijaitsee?",
    vaihtoehdot: ["Bryssel", "Frankfurt", "Luxemburg", "Strasbourg"],
    oikea: 1,
    tarkennus: "EKP toimii Frankfurt am Mainissa.",
    lahde: "Euroopan keskuspankki – yhteystiedot (Frankfurt am Main)",
    lahdeUrl: "https://www.ecb.europa.eu"
  },

  /* ---------- Kevyet yleiskysymykset ---------- */

  {
    id: "jeni-maa",
    aihe: "Yleistieto",
    tyyppi: "monivalinta",
    kysymys: "Minkä maan valuutta on jeni?",
    vaihtoehdot: ["Kiina", "Etelä-Korea", "Japani", "Thaimaa"],
    oikea: 2,
    lahde: "Yleistieto – Japanin jeni (JPY)"
  },
  {
    id: "viisisataa-seteli-vari",
    aihe: "Raha",
    tyyppi: "monivalinta",
    kysymys: "Minkä värinen on 500 euron seteli?",
    vaihtoehdot: ["Violetti", "Vihreä", "Punainen", "Sininen"],
    oikea: 0,
    tarkennus: "500 € seteli on violetti. Uusia ei ole painettu vuoden 2019 jälkeen.",
    lahde: "Euroopan keskuspankki – eurosetelit",
    lahdeUrl: "https://www.ecb.europa.eu/euro/banknotes/html/index.fi.html"
  },
  {
    id: "buffett-yhtio",
    aihe: "Sijoittaminen",
    tyyppi: "monivalinta",
    kysymys: "Minkä sijoitusyhtiön johdossa Warren Buffett on toiminut vuosikymmeniä?",
    vaihtoehdot: ["Berkshire Hathaway", "BlackRock", "Vanguard Group", "Bridgewater"],
    oikea: 0,
    lahde: "Wikipedia: Warren Buffett",
    lahdeUrl: "https://fi.wikipedia.org/wiki/Warren_Buffett"
  },
  {
    id: "porssi-harka",
    aihe: "Sijoittaminen",
    tyyppi: "monivalinta",
    kysymys: "Millä eläimellä kuvataan nousevaa pörssikurssia?",
    vaihtoehdot: ["Karhu", "Härkä", "Susi", "Kotka"],
    oikea: 1,
    tarkennus: "Nouseva markkina = härkämarkkina (bull), laskeva = karhumarkkina (bear).",
    lahde: "Yleistieto – härkämarkkina (nouseva) ja karhumarkkina (laskeva)"
  },
  {
    id: "satamarkka-seteli",
    aihe: "Raha",
    tyyppi: "monivalinta",
    kysymys: "Kuka oli kuvattuna viimeisimmässä 100 markan setelissä?",
    vaihtoehdot: ["Jean Sibelius", "Elias Lönnrot", "J. V. Snellman", "Aleksis Kivi"],
    oikea: 0,
    tarkennus: "Viimeisessä markkasarjassa 100 markan setelissä oli säveltäjä Jean Sibelius.",
    lahde: "Suomen Pankki, Rahamuseo – markka-ajan setelit",
    lahdeUrl: "https://www.suomenpankki.fi"
  },
  {
    id: "psd2",
    aihe: "Sääntely",
    tyyppi: "monivalinta",
    kysymys: "Mitä EU:n lyhenne PSD2 tarkoittaa?",
    vaihtoehdot: [
      "Toinen maksupalveludirektiivi",
      "Pankkien vakavaraisuusdirektiivi",
      "Henkilötietojen suojadirektiivi",
      "Sijoituspalveludirektiivi"
    ],
    oikea: 0,
    tarkennus: "PSD2 = Payment Services Directive 2 eli toinen maksupalveludirektiivi. Se avasi mm. tilitiedot kolmansille palveluntarjoajille (open banking) ja toi vahvan tunnistautumisen.",
    lahde: "Toinen maksupalveludirektiivi (EU) 2015/2366",
    lahdeUrl: "https://eur-lex.europa.eu/eli/dir/2015/2366/oj"
  },
  {
    id: "nordea-kotipaikka",
    aihe: "Pankkiala",
    tyyppi: "monivalinta",
    kysymys: "Minä vuonna Nordea siirsi konsernin kotipaikan Ruotsista Suomeen?",
    vaihtoehdot: ["2014", "2016", "2018", "2020"],
    oikea: 2,
    tarkennus: "Nordean kotipaikka siirtyi Helsinkiin 1.10.2018, jolloin se tuli EKP:n pankkivalvonnan piiriin.",
    lahde: "Wikipedia: Nordea; Nordean pörssitiedote 2018",
    lahdeUrl: "https://fi.wikipedia.org/wiki/Nordea"
  },

  /* ---------- Kuriositeetit ja yleistieto ---------- */

  {
    id: "samppanja-kuplat",
    aihe: "Yleistieto",
    tyyppi: "monivalinta",
    kysymys: "Tuoreimman tutkimuksen mukaan suunnilleen kuinka monta kuplaa nousee yhdestä samppanjalasillisesta?",
    vaihtoehdot: ["Noin 1 000", "Noin 100 000", "Noin 1 miljoona", "Noin 100 miljoonaa"],
    oikea: 2,
    tarkennus: "Fyysikko Gérard Liger-Belairin laskelma (2021): noin miljoona kuplaa lasillista kohti, eli karkeasti 7–8 miljoonaa pulloa kohti. Aiemmin arveltiin jopa 15–50 miljoonaa.",
    lahde: "Liger-Belair ym. (2021), J. Phys. Chem. B – tiedeuutisointi",
    lahdeUrl: "https://www.eurekalert.org/news-releases/918870"
  },
  {
    id: "eu-korkein-vuori",
    aihe: "Maantiede",
    tyyppi: "monivalinta",
    kysymys: "Mikä on korkein vuori Euroopan unionin rajojen sisällä?",
    vaihtoehdot: ["Matterhorn", "Mont Blanc", "Zugspitze", "Pico del Teide"],
    oikea: 1,
    tarkennus: "Mont Blanc (n. 4 800 m) sijaitsee Ranskan ja Italian rajalla. Sveitsi ei kuulu EU:hun, joten Alppien korkeimmat Sveitsin huiput eivät lasketa. Teide (3 715 m, Teneriffa) on Espanjan korkein.",
    lahde: "Wikipedia: Mont Blanc",
    lahdeUrl: "https://fi.wikipedia.org/wiki/Mont_Blanc"
  },
  {
    id: "eu-suurin-kaupunki",
    aihe: "Maantiede",
    tyyppi: "monivalinta",
    kysymys: "Mikä seuraavista on pinta-alaltaan Euroopan unionin suurin kaupunki (kunta)?",
    vaihtoehdot: ["Berliini", "Madrid", "Kiiruna", "Rovaniemi"],
    oikea: 2,
    tarkennus: "Kiirunan kunta Ruotsissa on noin 20 000 km² – enimmäkseen erämaata. Rovaniemi (n. 8 000 km²) on toinen kandidaatti. Kaupunkialueen (taajama) mukaan mitattuna suurin on Pariisi.",
    lahde: "Wikipedia: Kiruna Municipality",
    lahdeUrl: "https://en.wikipedia.org/wiki/Kiruna_Municipality"
  },
  {
    id: "suomen-korkein-tunturi",
    aihe: "Maantiede",
    tyyppi: "monivalinta",
    kysymys: "Mikä on Suomen korkein tunturi?",
    vaihtoehdot: ["Saana", "Ylläs", "Halti", "Aakenustunturi"],
    oikea: 2,
    tarkennus: "Suomen korkein kohta (1 324 m) on Haltin luoteisrinteellä. Haltin varsinainen huippu (1 365 m) on Norjan puolella rajaa.",
    lahde: "Wikipedia: Halti",
    lahdeUrl: "https://fi.wikipedia.org/wiki/Halti"
  },

  /* ---------- Musa- ja vuosi 2026 -visa ---------- */

  {
    id: "nvidia-toimitusjohtaja",
    aihe: "Teknologia",
    tyyppi: "avoin",
    kysymys: "Mikä on NVIDIAn toimitusjohtajan nimi?",
    vastaus: "Jensen Huang",
    tarkennus: "Jensen Huang perusti NVIDIAn vuonna 1993 ja on johtanut sitä siitä asti.",
    lahde: "Wikipedia: Jensen Huang",
    lahdeUrl: "https://en.wikipedia.org/wiki/Jensen_Huang"
  },
  {
    id: "gpt-lyhenne",
    aihe: "Teknologia",
    tyyppi: "monivalinta",
    kysymys: "Mitä ChatGPT:n GPT tarkoittaa?",
    vaihtoehdot: [
      "General Problem Terminator",
      "Generative Pre-trained Transformer",
      "Google Powered Technology",
      "Great Personal Therapist"
    ],
    oikea: 1,
    tarkennus: "Generative Pre-trained Transformer – OpenAI:n kielimallien arkkitehtuuri.",
    lahde: "Wikipedia: Generative pre-trained transformer",
    lahdeUrl: "https://en.wikipedia.org/wiki/Generative_pre-trained_transformer"
  },
  {
    id: "mm-2026-jalkapallo",
    aihe: "Urheilu",
    tyyppi: "monivalinta",
    kysymys: "Mikä maa voitti jalkapallon MM-kisat 2026?",
    vaihtoehdot: ["Argentiina", "Espanja", "Brasilia", "Suomi, vihdoinkin!"],
    oikea: 1,
    tarkennus: "Espanja voitti finaalissa Argentiinan 1–0 jatkoajalla (Ferran Torres, 106. min) 19.7.2026 New Jerseyssä.",
    lahde: "FIFA: Spain crowned World Cup 2026 champions",
    lahdeUrl: "https://inside.fifa.com/en/news/spain-crowned-world-cup-2026-champions-new-york-new-jersey"
  },
  {
    id: "leijonat-mm-kullat",
    aihe: "Urheilu",
    tyyppi: "monivalinta",
    kysymys: "Montako kertaa Suomi on voittanut miesten jääkiekon MM-kultaa (vuoteen 2026 mennessä)?",
    vaihtoehdot: ["3", "4", "5", "6"],
    oikea: 2,
    tarkennus: "Kultaa on tullut vuosina 1995, 2011, 2019, 2022 ja 2026.",
    lahde: "Wikipedia: Jääkiekon maailmanmestaruuskilpailut",
    lahdeUrl: "https://fi.wikipedia.org/wiki/J%C3%A4%C3%A4kiekon_maailmanmestaruuskilpailut"
  },
  {
    id: "oscar-elokuva-2026",
    aihe: "Elokuvat",
    tyyppi: "monivalinta",
    kysymys: "Mikä elokuva voitti parhaan elokuvan Oscarin vuonna 2026?",
    vaihtoehdot: ["Sinners", "One Battle After Another", "Barbie 2", "Mission Impossible: Vielä kerran"],
    oikea: 1,
    tarkennus: "98. Oscar-gaala järjestettiin 15.3.2026. Paul Thomas Anderson voitti samalla parhaan ohjaajan palkinnon.",
    lahde: "NPR: Oscar-voittajat 2026",
    lahdeUrl: "https://www.npr.org/nx-s1-5739287"
  },
  {
    id: "oscar-animaatio-2026",
    aihe: "Elokuvat",
    tyyppi: "monivalinta",
    kysymys: "Mikä elokuva voitti parhaan animaatioelokuvan Oscarin vuonna 2026?",
    vaihtoehdot: ["Zootopia 2", "KPop Demon Hunters", "Inside Out 3", "Shrek 5"],
    oikea: 1,
    lahde: "NPR: Oscar-voittajat 2026",
    lahdeUrl: "https://www.npr.org/nx-s1-5739287"
  },
  {
    id: "superbowl-2026",
    aihe: "Musiikki",
    tyyppi: "monivalinta",
    kysymys: "Kuka oli vuoden 2026 Super Bowlin puoliaikashow'n pääesiintyjä?",
    vaihtoehdot: ["Taylor Swift", "Bad Bunny", "Beyoncé", "Pitbull, koska Mr. Worldwide on kaikkialla"],
    oikea: 1,
    lahde: "Wikipedia: Super Bowl LX halftime show",
    lahdeUrl: "https://en.wikipedia.org/wiki/Super_Bowl_LX_halftime_show"
  },
  {
    id: "pitbull-helsinki",
    aihe: "Musiikki",
    tyyppi: "avoin",
    kysymys: "Kuka esiintyi Helsingin Veikkaus Arenalla joulukuun alussa 2026, ja tunnetaan myös nimellä Mr. Worldwide?",
    vastaus: "Pitbull",
    tarkennus: "Pitbullin \"I'm Back!\" -kiertue pysähtyi Helsingissä 7.–8.12.2026.",
    lahde: "MyHelsinki: Pitbull",
    lahdeUrl: "https://www.myhelsinki.fi/fi/events/pitbull-2/"
  },
  {
    id: "spotify-maailma-2026",
    aihe: "Musiikki",
    tyyppi: "monivalinta",
    kysymys: "Kuka oli Spotifyn maailmanlaajuisesti kuunnelluin artisti vuonna 2026?",
    vaihtoehdot: ["Taylor Swift", "The Weeknd", "Bad Bunny", "Drake"],
    oikea: 2,
    tarkennus: "Bad Bunny oli Spotifyn kuunnelluin artisti ennätykselliset viidennen kerran, yli 19,5 miljardilla striimillä.",
    lahde: "Music Business Worldwide: Spotify Wrapped 2026",
    lahdeUrl: "https://www.musicbusinessworldwide.com/spotify-wrapped-2026-bad-bunny-is-the-platforms-most-streamed-artist-globally-for-a-record-fifth-time-with-over-19-5bn-streams/"
  },
  {
    id: "spotify-suomi-2026",
    aihe: "Musiikki",
    tyyppi: "monivalinta",
    kysymys: "Kuka oli Spotifyn mukaan Suomen kuunnelluin suomalainen artisti vuonna 2026?",
    vaihtoehdot: ["Cheek", "Käärijä", "Isac Elliot", "Haloo Helsinki"],
    oikea: 2,
    tarkennus: "Isac Elliotin \"Ai että\" oli myös kuunnelluin suomalainen yksittäinen kappale; kakkosena oli Euroviisu-kappale \"Liekinheitin\".",
    lahde: "Verkkouutiset: Tässä ovat Suomen kuunnelluimmat artistit",
    lahdeUrl: "https://verkkouutiset.fi/a/tassa-ovat-suomen-kuunnelluimmat-artistit"
  },
  {
    id: "euroviisut-suomi-2026",
    aihe: "Euroviisut",
    tyyppi: "monivalinta",
    kysymys: "Millä kappaleella Linda Lampenius ja Pete Parkkonen edustivat Suomea Euroviisuissa 2026?",
    vaihtoehdot: ["Tulipalo", "Liekinheitin", "Cha Cha Cha 2.0", "Sydänkohtaus"],
    oikea: 1,
    lahde: "Eurovision.com: Linda Lampenius x Pete Parkkonen",
    lahdeUrl: "https://www.eurovision.com/eurovision-song-contest/vienna-2026/participants/linda-lampenius-x-pete-parkkonen/"
  },
  {
    id: "euroviisut-voittaja-2026",
    aihe: "Euroviisut",
    tyyppi: "avoin",
    kysymys: "Mikä maa voitti Euroviisut 2026 Wienissä?",
    vastaus: "Bulgaria",
    tarkennus: "Bulgarian ensimmäinen Euroviisu-voitto, 516 pistettä. Toisena Israel ja kolmantena Romania.",
    lahde: "RTÉ: Bulgaria wins Eurovision in Vienna",
    lahdeUrl: "https://www.rte.ie/entertainment/2026/0516/1573733-bulgaria-wins-eurovision-song-contest-in-vienna/"
  },
  {
    id: "euroviisut-voittajakappale-2026",
    aihe: "Euroviisut",
    tyyppi: "avoin",
    kysymys: "Bonus: Mikä oli Euroviisut 2026 voittaneen kappaleen ja artistin nimi?",
    vastaus: "Dara – Bangaranga",
    bonus: true,
    lahde: "NPR: Eurovision winner Dara, Bangaranga",
    lahdeUrl: "https://www.npr.org/2026/05/16/nx-s1-5824393/eurovision-winner-dara-bangaranga-bulgaria-vienna-austria"
  },
  {
    id: "lordi-voitto",
    aihe: "Euroviisut",
    tyyppi: "monivalinta",
    kysymys: "Minä vuonna Lordi voitti Euroviisut kappaleella Hard Rock Hallelujah?",
    vaihtoehdot: ["2004", "2006", "2008", "2010"],
    oikea: 1,
    tarkennus: "Voitto tuli Ateenassa 2006 – Suomen ensimmäinen Euroviisu-voitto.",
    lahde: "Wikipedia: Lordi",
    lahdeUrl: "https://fi.wikipedia.org/wiki/Lordi"
  },
  {
    id: "euroviisu-voittajat-jarjesta",
    aihe: "Euroviisut",
    tyyppi: "jarjesta",
    kysymys: "Järjestä Euroviisujen voittajamaat vanhimmasta tuoreimpaan.",
    kohteet: ["Ruotsi (Loreen)", "Suomi (Lordi)", "Sveitsi (Nemo)", "Italia (Måneskin)"],
    oikea: ["Suomi (Lordi)", "Italia (Måneskin)", "Ruotsi (Loreen)", "Sveitsi (Nemo)"],
    tarkennus: "Lordi 2006, Måneskin 2021, Loreen 2023, Nemo 2024.",
    lahde: "Wikipedia: Luettelo Euroviisujen voittajista",
    lahdeUrl: "https://fi.wikipedia.org/wiki/Eurovision_laulukilpailu"
  },
  {
    id: "nobel-rauha-2026",
    aihe: "Uutiset 2026",
    tyyppi: "monivalinta",
    kysymys: "Kuka sai Nobelin rauhanpalkinnon vuonna 2026?",
    vaihtoehdot: ["Donald Trump", "Elon Musk", "Navi Pillay", "Volodymyr Zelenskyi"],
    oikea: 2,
    tarkennus: "Etelä-Afrikkalainen juristi ja entinen YK:n ihmisoikeusvaltuutettu Navi Pillay. Palkinto julkistettiin 9.10.2026.",
    lahde: "Nobelprize.org: Nobel Peace Prize 2026",
    lahdeUrl: "https://www.nobelprize.org/prizes/peace/2026/press-release/"
  },
  {
    id: "freddie-oikea-nimi",
    aihe: "Musiikki",
    tyyppi: "avoin",
    kysymys: "Mikä oli Queenin Freddie Mercuryn oikea nimi?",
    vastaus: "Farrokh Bulsara",
    lahde: "Wikipedia: Freddie Mercury",
    lahdeUrl: "https://fi.wikipedia.org/wiki/Freddie_Mercury"
  },
  {
    id: "olen-suomalainen-alkupera",
    aihe: "Musiikki",
    tyyppi: "monivalinta",
    kysymys: "Minkä maalainen on kappaleen \"Olen suomalainen\" alkuperäinen versio?",
    vaihtoehdot: ["Ruotsi", "Italia", "Saksa", "Espanja"],
    oikea: 1,
    tarkennus: "Kari Tapion klassikko on suomennos Toto Cutugnon kappaleesta \"L'Italiano\". Suomenkieliset sanat on tehnyt Raul Reiman.",
    lahde: "Wikipedia: Olen suomalainen (kappale)",
    lahdeUrl: "https://fi.wikipedia.org/wiki/Olen_suomalainen_(kappale)"
  },
  {
    id: "haloo-helsinki-jasenet",
    aihe: "Musiikki",
    tyyppi: "monivalinta",
    kysymys: "Montako jäsentä on Haloo Helsinki! -yhtyeessä?",
    vaihtoehdot: ["3", "4", "5", "6"],
    oikea: 1,
    tarkennus: "Elli Haloo (laulu, basso), Jere Marttila (kitara), Leo Hakanen (kitara) ja Jukka Soldan (rummut).",
    lahde: "Wikipedia: Haloo Helsinki!",
    lahdeUrl: "https://en.wikipedia.org/wiki/Haloo_Helsinki!"
  },
  {
    id: "dolly-i-will-always-love-you",
    aihe: "Musiikki",
    tyyppi: "monivalinta",
    kysymys: "Kuka levytti ensimmäisenä kappaleen \"I Will Always Love You\" (1973), jonka Whitney Houston teki maailmanmaineeseen 1992?",
    vaihtoehdot: ["Dolly Parton", "Celine Dion", "Tina Turner", "Barbra Streisand"],
    oikea: 0,
    tarkennus: "Dolly Parton sävelsi ja levytti kappaleen itse.",
    lahde: "Wikipedia: I Will Always Love You",
    lahdeUrl: "https://en.wikipedia.org/wiki/I_Will_Always_Love_You"
  },
  {
    id: "mariah-julkaisuvuosi",
    aihe: "Joulumusiikki",
    tyyppi: "monivalinta",
    kysymys: "Minä vuonna Mariah Careyn joulusuosikki \"All I Want for Christmas Is You\" julkaistiin?",
    vaihtoehdot: ["1984", "1994", "2004", "2014"],
    oikea: 1,
    tarkennus: "Kappale julkaistiin vuonna 1994 Merry Christmas -albumilta. Listaykköseksi se nousi vasta joulukuussa 2019.",
    lahde: "Wikipedia: All I Want for Christmas Is You",
    lahdeUrl: "https://en.wikipedia.org/wiki/All_I_Want_for_Christmas_Is_You"
  },
  {
    id: "last-christmas-sanat",
    aihe: "Joulumusiikki",
    tyyppi: "avoin",
    kysymys: "Täydennä Wham!:n sanat: \"Last Christmas, I gave you my ___, but the very next day you gave it away.\"",
    vastaus: "heart",
    tarkennus: "Wham! – Last Christmas (1984).",
    lahde: "Wikipedia: Last Christmas",
    lahdeUrl: "https://en.wikipedia.org/wiki/Last_Christmas"
  },
  {
    id: "last-christmas-julkaisuvuosi",
    aihe: "Joulumusiikki",
    tyyppi: "monivalinta",
    kysymys: "Minä vuonna Wham! julkaisi kappaleen \"Last Christmas\"?",
    vaihtoehdot: ["1974", "1984", "1994", "2004"],
    oikea: 1,
    tarkennus: "Last Christmas julkaistiin joulukuussa 1984.",
    lahde: "Wikipedia: Last Christmas",
    lahdeUrl: "https://en.wikipedia.org/wiki/Last_Christmas"
  },
  {
    id: "joulupukin-koti",
    aihe: "Joulu",
    tyyppi: "monivalinta",
    kysymys: "Mistä joulupukin kerrotaan olevan kotoisin?",
    vaihtoehdot: ["Korvatunturilta", "Pyhätunturilta", "Napapiirin Rovaniemeltä", "Saanatunturilta"],
    oikea: 0,
    tarkennus: "Suomalaisen perimätiedon mukaan joulupukki asuu Korvatunturilla Lapissa. Rovaniemellä on joulupukin virallinen kaupunki ja Joulupukin Pajakylä.",
    lahde: "Wikipedia: Joulupukki",
    lahdeUrl: "https://fi.wikipedia.org/wiki/Joulupukki"
  },
  {
    id: "dolly-vai-mariah-levymyynti",
    aihe: "Musiikki",
    tyyppi: "monivalinta",
    kysymys: "Kumpi artisti on myynyt enemmän levyjä: Dolly Parton vai Mariah Carey?",
    vaihtoehdot: ["Dolly Parton", "Mariah Carey"],
    oikea: 1,
    tarkennus: "Mariah Careyn arvioidaan myyneen yli 200 miljoonaa levyä ympäri maailmaa, Dolly Partonin noin 100 miljoonaa. Luvut ovat arvioita.",
    lahde: "Wikipedia: Mariah Carey",
    lahdeUrl: "https://en.wikipedia.org/wiki/Mariah_Carey"
  },
  {
    id: "striimatuin-joululaulu",
    aihe: "Joulumusiikki",
    tyyppi: "monivalinta",
    kysymys: "Mikä joululaulu on striimatuin Spotifyssa kautta aikojen?",
    vaihtoehdot: [
      "Last Christmas (Wham!)",
      "All I Want for Christmas Is You (Mariah Carey)",
      "Rockin' Around the Christmas Tree (Brenda Lee)",
      "Jingle Bell Rock (Bobby Helms)"
    ],
    oikea: 1,
    tarkennus: "Mariah Careyn kappale on Spotifyn striimatuin joululaulu; Wham!:n Last Christmas on yleensä kakkosena. Järjestys perustuu striimimääriin, ei esim. radiosoittoihin.",
    lahde: "CBS News: Spotify reveals most-streamed holiday songs",
    lahdeUrl: "https://www.cbsnews.com/news/mariah-carey-spotify-reveals-most-streamed-holiday-songs"
  },
  {
    id: "dollyn-kummityttona",
    aihe: "Musiikki",
    tyyppi: "monivalinta",
    kysymys: "Kuka popartisti on Dolly Partonin kummityttö?",
    vaihtoehdot: ["Taylor Swift", "Miley Cyrus", "Selena Gomez", "Billie Eilish"],
    oikea: 1,
    tarkennus: "Dolly Parton on Miley Cyrusin kummitäti. Cyrusin isä Billy Ray Cyrus ja Parton tunsivat toisensa jo ennen Hannah Montana -sarjaa, jossa Parton esiintyi vierailijana.",
    lahde: "Wikipedia: Miley Cyrus",
    lahdeUrl: "https://en.wikipedia.org/wiki/Miley_Cyrus"
  },
  {
    id: "brent-hinta-2026",
    aihe: "Talous",
    tyyppi: "monivalinta",
    kysymys: "Kuinka paljon raakaöljyn (Brent) hinta on noussut vuoden 2026 alusta?",
    vaihtoehdot: ["Noin 10 %", "Noin 25 %", "Noin 50 %", "Noin 100 %"],
    oikea: 2,
    tarkennus: "Brent maksoi vuoden alussa noin 61 dollaria tynnyriltä ja joulukuun alussa noin 90 dollaria, eli nousua on noin 50 %. Hinta elää päivittäin, joten luku on suuntaa-antava.",
    lahde: "World Oil Monitor: Brent Crude Oil Price",
    lahdeUrl: "https://worldoilmonitor.com/brent"
  },
  {
    id: "spacex-listautuminen",
    aihe: "Talous",
    tyyppi: "avoin",
    kysymys: "Mikä yhtiö teki vuonna 2026 historian suurimman pörssilistautumisen?",
    vastaus: "SpaceX",
    tarkennus: "SpaceX listautui Nasdaqiin 12.6.2026 ja keräsi noin 75 miljardia dollaria. Yhtiön arvo oli listautumishinnalla noin 1,77 biljoonaa dollaria, ja ensimmäisen kauppapäivän päätteeksi yli 2 biljoonaa.",
    lahde: "CBS News: SpaceX stock soars on first day of trading",
    lahdeUrl: "https://www.cbsnews.com/news/spacex-stock-price-ipo-spcx-initial-public-offering/"
  },
  {
    id: "nvidia-puheenjohtaja",
    aihe: "Teknologia",
    tyyppi: "avoin",
    kysymys: "Mikä uusi tehtävä perustettiin Nvidian hallitukseen ensimmäistä kertaa toimitusjohtajan eron yhteydessä?",
    vastaus: "Hallituksen puheenjohtaja (Harvey C. Jones)",
    tarkennus: "Jensen Huang erosi toimitusjohtajan tehtävästä (ilmoitus 12.11.2026), ja talousjohtaja Colette Kress nimitettiin väliaikaiseksi toimitusjohtajaksi. Harvey C. Jones nimitettiin yhtiön ensimmäiseksi hallituksen puheenjohtajaksi. Huang palasi toimitusjohtajaksi 23.11.2026, 11 päivää eronsa jälkeen.",
    lahde: "NVIDIA Newsroom: NVIDIA Announces CEO Transition",
    lahdeUrl: "https://nvidianews.nvidia.com/news/nvidia-announces-ceo-transition"
  }
];

window.PELIT = [
  {
    id: "pankkivisa",
    nimi: "Pankki- ja finanssivisa",
    kuvaus: "Aktia, Suomen pankkihistoria, alan sääntely ja kevyempää rahatietoutta – kaikki yhdessä.",
    kysymykset: [
      // Aktia & Suomen pankkimaailma
      "aktia-alkuperainen-nimi",
      "aktia-eka-tallettaja",
      "aktia-porssi",
      "aktia-paakonttori",
      "aktia-riskivaliokunta",
      "oma-sp-ongelmat",
      "asuntolaina-jarjestys",
      "nordea-kotipaikka",
      "eka-pankkiautomaatti",
      "eka-verkkopankki",
      "suomen-pankki-perustettu",
      // Finanssiala & sääntely
      "gdpr-sakko",
      "operatiiviset-tappiot",
      "vanhin-keskuspankki",
      "basel-pilarit",
      "psd2",
      "sepa-lyhenne",
      "euro-kateinen",
      "talletussuoja",
      "iban-pituus",
      "ekp-sijainti",
      // Kevyemmät
      "jeni-maa",
      "viisisataa-seteli-vari",
      "buffett-yhtio",
      "porssi-harka",
      "satamarkka-seteli",
      // Kuriositeetit
      "samppanja-kuplat",
      "eu-korkein-vuori",
      "eu-suurin-kaupunki",
      "suomen-korkein-tunturi"
    ]
  },
  {
    id: "musavisa2026",
    teema: "joulu",           // joulun väriteema (css: body.teema-joulu)
    nimi: "Musa- ja vuosi 2026 -visa",
    kuvaus: "Euroviisuja, joulumusiikkia, suomipoppia ja kaikki, mitä vuonna 2026 tapahtui.",
    kysymykset: [
      "nvidia-toimitusjohtaja",
      "gpt-lyhenne",
      "mm-2026-jalkapallo",
      "leijonat-mm-kullat",
      "oscar-elokuva-2026",
      "oscar-animaatio-2026",
      "superbowl-2026",
      "pitbull-helsinki",
      "spotify-maailma-2026",
      "spotify-suomi-2026",
      "euroviisut-suomi-2026",
      "euroviisut-voittaja-2026",
      "euroviisut-voittajakappale-2026",
      "lordi-voitto",
      "euroviisu-voittajat-jarjesta",
      "nobel-rauha-2026",
      "freddie-oikea-nimi",
      "olen-suomalainen-alkupera",
      "haloo-helsinki-jasenet",
      "dolly-i-will-always-love-you",
      "mariah-julkaisuvuosi",
      "last-christmas-sanat",
      "last-christmas-julkaisuvuosi",
      "joulupukin-koti",
      "dolly-vai-mariah-levymyynti",
      "striimatuin-joululaulu",
      "dollyn-kummityttona",
      "brent-hinta-2026",
      "spacex-listautuminen",
      "nvidia-puheenjohtaja"
    ]
  },
  {
    id: "arpa",
    nimi: "Arpapeli",
    kuvaus: "Satunnaiset kysymykset koko pankista – uusi setti joka kierrokselle.",
    satunnainen: true,
    maara: 12
  }
];
