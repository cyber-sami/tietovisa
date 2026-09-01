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
    tarkennus: "Helsingin kaupungin säästöpankki – Suomen ensimmäinen säästöpankki. Aktia juontaa juurensa tähän."
  },
  {
    id: "aktia-eka-tallettaja",
    aihe: "Aktia",
    tyyppi: "avoin",
    kysymys: "Aktian edeltäjän ensimmäinen tallettaja huhtikuussa 1826 oli kalastajan tytär. Mikä oli hänen nimensä?",
    vastaus: "Henna Schalin",
    bonus: true,
    tarkennus: "Ensimmäinen talletus tehtiin huhtikuussa 1826."
  },
  {
    id: "aktia-porssi",
    aihe: "Aktia",
    tyyppi: "monivalinta",
    kysymys: "Minä vuonna Aktian osake listautui Helsingin pörssiin?",
    vaihtoehdot: ["2005", "2009", "2013", "2016"],
    oikea: 1,
    tarkennus: "Aktia on ollut pörssilistattu vuodesta 2009."
  },
  {
    id: "aktia-paakonttori",
    aihe: "Aktia",
    tyyppi: "monivalinta",
    kysymys: "Missä kaupungissa sijaitsee Aktian pääkonttori?",
    vaihtoehdot: ["Turku", "Vaasa", "Helsinki", "Porvoo"],
    oikea: 2,
    tarkennus: "Aktian pääkonttori on Helsingissä."
  },
  {
    id: "aktia-riskivaliokunta",
    aihe: "Aktia",
    tyyppi: "avoin",
    kysymys: "Kuka toimii Aktian hallituksen riskivaliokunnan puheenjohtajana?",
    vastaus: "Maria Jerhamre Engström",
    tarkennus: "Maria Jerhamre Engström on Aktian hallituksen jäsen ja riskivaliokunnan puheenjohtaja."
  },
  {
    id: "oma-sp-ongelmat",
    aihe: "Pankkiala",
    tyyppi: "monivalinta",
    kysymys: "Minä vuonna Oma Säästöpankin tilinpäätös- ja arvostusongelmat nousivat laajaan julkisuuteen?",
    vaihtoehdot: ["2021", "2022", "2023", "2024"],
    oikea: 3,
    tarkennus: "Ongelmat nousivat julkisuuteen 2024, ja ne johtivat muun muassa johdon vaihdoksiin."
  },
  {
    id: "asuntolaina-jarjestys",
    aihe: "Pankkiala",
    tyyppi: "jarjesta",
    kysymys: "Järjestä toimijat Suomen asuntoluottojen markkinaosuuden mukaan suurimmasta pienimpään (suuntaa-antava).",
    kohteet: ["Aktia", "Danske Bank", "Nordea", "OP", "S-Pankki", "Ålandsbanken"],
    oikea: ["OP", "Nordea", "Danske Bank", "S-Pankki", "Aktia", "Ålandsbanken"],
    tarkennus: "OP on selvästi suurin (~40 % asuntoluottokannasta), Nordea toinen. Loppupää vaihtelee vuosittain – tarkastaja voi antaa osapisteitä lähelle osuneista."
  },
  {
    id: "eka-pankkiautomaatti",
    aihe: "Pankkihistoria",
    tyyppi: "monivalinta",
    kysymys: "Minä vuonna Suomessa otettiin käyttöön ensimmäinen reaaliaikainen (”on line”) pankkiautomaatti?",
    vaihtoehdot: ["1975", "1978", "1980", "1985"],
    oikea: 1,
    tarkennus: "Suomen Yhdyspankki avasi ensimmäisen reaaliaikaisen MiniSYP-automaatin Tampereella 4.5.1978."
  },
  {
    id: "eka-verkkopankki",
    aihe: "Pankkihistoria",
    tyyppi: "monivalinta",
    kysymys: "Milloin ensimmäiset verkkopankkipalvelut otettiin Suomessa käyttöön?",
    vaihtoehdot: ["1982", "1989", "1996", "2001"],
    oikea: 0,
    tarkennus: "Suomen Yhdyspankki tarjosi yritysasiakkaille sähköisen pankkiyhteyden jo 1982 – yhtenä maailman ensimmäisistä. Kuluttajille palvelut yleistyivät 1980-luvun kuluessa."
  },
  {
    id: "suomen-pankki-perustettu",
    aihe: "Pankkihistoria",
    tyyppi: "monivalinta",
    kysymys: "Minä vuonna Suomen Pankki perustettiin?",
    vaihtoehdot: ["1811", "1860", "1906", "1917"],
    oikea: 0,
    tarkennus: "Suomen Pankki perustettiin 1811, jo ennen Suomen itsenäistymistä. Se on yksi maailman vanhimmista keskuspankeista."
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
    tarkennus: "Ylempi taso: 20 milj. € tai 4 % konsernin maailmanlaajuisesta vuosiliikevaihdosta – kumpi on suurempi."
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
    tarkennus: "Luottotappiot ovat luottoriskiä, eivät operatiivista riskiä. Valtaosa operatiivisista tappiotapahtumista liittyy prosesseihin ja inhimillisiin virheisiin."
  },
  {
    id: "vanhin-keskuspankki",
    aihe: "Finanssihistoria",
    tyyppi: "monivalinta",
    kysymys: "Mikä on maailman vanhin edelleen toimiva keskuspankki?",
    vaihtoehdot: ["Bank of England", "Sveriges Riksbank", "Banque de France", "Suomen Pankki"],
    oikea: 1,
    tarkennus: "Sveriges Riksbank perustettiin 1668. Bank of England 1694, Suomen Pankki 1811."
  },
  {
    id: "basel-pilarit",
    aihe: "Sääntely",
    tyyppi: "monivalinta",
    kysymys: "Mikä näistä EI kuulu Basel-kehikon kolmeen pilariin?",
    vaihtoehdot: ["Pääomavaatimukset", "Markkinakuri", "Viranomaisvalvonta", "Kuluttajansuoja"],
    oikea: 3,
    tarkennus: "Kolme pilaria: 1) vähimmäispääomavaatimukset, 2) valvojan arvio, 3) markkinakuri ja julkistaminen."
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
    tarkennus: "Yhtenäinen euromaksualue."
  },
  {
    id: "euro-kateinen",
    aihe: "Raha",
    tyyppi: "monivalinta",
    kysymys: "Minä vuonna euro otettiin käyttöön käteisenä (setelit ja kolikot) Suomessa?",
    vaihtoehdot: ["1999", "2000", "2002", "2004"],
    oikea: 2,
    tarkennus: "Eurokäteinen tuli käyttöön 1.1.2002. Tilivaluuttana euro oli jo 1999."
  },
  {
    id: "talletussuoja",
    aihe: "Sääntely",
    tyyppi: "monivalinta",
    kysymys: "Kuinka suuri on tallettajan talletussuoja suomalaisessa pankissa (tallettajaa ja pankkia kohti)?",
    vaihtoehdot: ["20 000 €", "50 000 €", "100 000 €", "Rajaton"],
    oikea: 2,
    tarkennus: "EU-tasoinen talletussuoja on 100 000 € tallettajaa ja pankkia kohti."
  },
  {
    id: "iban-pituus",
    aihe: "Maksaminen",
    tyyppi: "monivalinta",
    kysymys: "Montako merkkiä suomalaisessa IBAN-tilinumerossa on?",
    vaihtoehdot: ["14", "16", "18", "20"],
    oikea: 2,
    tarkennus: "Suomalainen IBAN on 18 merkkiä: FI + 16 numeroa."
  },
  {
    id: "ekp-sijainti",
    aihe: "Finanssiala",
    tyyppi: "monivalinta",
    kysymys: "Missä kaupungissa Euroopan keskuspankin (EKP) pääkonttori sijaitsee?",
    vaihtoehdot: ["Bryssel", "Frankfurt", "Luxemburg", "Strasbourg"],
    oikea: 1,
    tarkennus: "EKP toimii Frankfurt am Mainissa."
  },

  /* ---------- Kevyet yleiskysymykset ---------- */

  {
    id: "jeni-maa",
    aihe: "Yleistieto",
    tyyppi: "monivalinta",
    kysymys: "Minkä maan valuutta on jeni?",
    vaihtoehdot: ["Kiina", "Etelä-Korea", "Japani", "Thaimaa"],
    oikea: 2
  },
  {
    id: "viisisataa-seteli-vari",
    aihe: "Raha",
    tyyppi: "monivalinta",
    kysymys: "Minkä värinen on 500 euron seteli?",
    vaihtoehdot: ["Violetti", "Vihreä", "Punainen", "Sininen"],
    oikea: 0,
    tarkennus: "500 € seteli on violetti. Uusia ei ole painettu vuoden 2019 jälkeen."
  },
  {
    id: "buffett-yhtio",
    aihe: "Sijoittaminen",
    tyyppi: "monivalinta",
    kysymys: "Minkä sijoitusyhtiön johdossa Warren Buffett on toiminut vuosikymmeniä?",
    vaihtoehdot: ["Berkshire Hathaway", "BlackRock", "Vanguard Group", "Bridgewater"],
    oikea: 0
  },
  {
    id: "porssi-harka",
    aihe: "Sijoittaminen",
    tyyppi: "monivalinta",
    kysymys: "Millä eläimellä kuvataan nousevaa pörssikurssia?",
    vaihtoehdot: ["Karhu", "Härkä", "Susi", "Kotka"],
    oikea: 1,
    tarkennus: "Nouseva markkina = härkämarkkina (bull), laskeva = karhumarkkina (bear)."
  },
  {
    id: "satamarkka-seteli",
    aihe: "Raha",
    tyyppi: "monivalinta",
    kysymys: "Kuka oli kuvattuna viimeisimmässä 100 markan setelissä?",
    vaihtoehdot: ["Jean Sibelius", "Elias Lönnrot", "J. V. Snellman", "Aleksis Kivi"],
    oikea: 0,
    tarkennus: "Viimeisessä markkasarjassa 100 markan setelissä oli säveltäjä Jean Sibelius."
  },
  {
    id: "psd2",
    aihe: "Sääntely",
    tyyppi: "monivalinta",
    kysymys: "Mitä EU:n lyhenne PSD2 tarkoittaa?",
    vaihtoehdot: [
      "Toinen maksupalveludirektiivi (Payment Services Directive 2)",
      "Pankkien vakavaraisuusdirektiivi",
      "Henkilötietojen suojadirektiivi",
      "Sijoituspalveludirektiivi"
    ],
    oikea: 0,
    tarkennus: "PSD2 avasi mm. tilitiedot kolmansille palveluntarjoajille (open banking) ja toi vahvan tunnistautumisen."
  },
  {
    id: "nordea-kotipaikka",
    aihe: "Pankkiala",
    tyyppi: "monivalinta",
    kysymys: "Minä vuonna Nordea siirsi konsernin kotipaikan Ruotsista Suomeen?",
    vaihtoehdot: ["2014", "2016", "2018", "2020"],
    oikea: 2,
    tarkennus: "Nordean kotipaikka siirtyi Helsinkiin 1.10.2018, jolloin se tuli EKP:n pankkivalvonnan piiriin."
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
      "satamarkka-seteli"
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
