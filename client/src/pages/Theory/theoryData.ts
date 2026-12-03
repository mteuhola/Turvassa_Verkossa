export interface TheoryContent {
  sections: {
    heading?: string;
    paragraphs: string[];
    characterPortrait?: boolean;
  }[];
}

export const courseIntroductions: Record<string, TheoryContent> = {
  passwords: {
    sections: [
      {
        heading: "Tervetuloa tutustumaan salasanoihin!",
        paragraphs: [
          "Salasanoja tarvitaan esimerkiksi sähköpostissa, verkkokaupoissa ja sosiaalisessa mediassa. Niiden avulla pidät omat tietosi suojassa.",
          "Helposti muistettava salasana tuntuu houkuttelevalta. Jos se on lyhyt tai tuttu sana, muutkin voivat arvata sen. Onneksi salasanasta voi tehdä vahvemman melko helposti.",
        ],
      },
      {
        heading: "Miksi sähköpostin salasana on tärkeä?",
        paragraphs: [
          "Sähköpostiisi tulee viestejä läheisiltä ja eri palveluista. Sen kautta voit myös vaihtaa monien palveluiden unohtuneita salasanoja.",
          "Jos joku pääsee sähköpostiisi, hän voi yrittää päästä myös muihin palveluihisi. Siksi sähköpostin salasanaan kannattaa kiinnittää erityistä huomiota. Älä käytä sitä muualla.",
        ],
      },
      {
        heading: "Millainen on hyvä salasana?",
        paragraphs: [
          "Hyvä salasana on pitkä ja vaikea arvata. Pyri vähintään 15 merkkiin.",
          "Vältä helposti arvattavia tietoja, kuten omaa nimeäsi tai syntymäaikaasi. Valitse myös eri salasana jokaiseen palveluun.",
          "Voit yhdistää useita sanoja, jotka eivät liity toisiinsa. Näin saat pitkän salasanan, jonka voit silti muistaa.",
        ],
      },
      {
        heading: "Muista nämä",
        paragraphs: [
          "1. Valitse pitkä salasana, jota muiden on vaikea arvata.",
          "2. Käytä eri salasanaa jokaisessa palvelussa.",
          "3. Suojaa sähköpostisi salasana erityisen hyvin.",
        ],
      },
    ],
  },
  phishing: {
    sections: [
      {
        heading: "Tervetuloa tutkimaan epäilyttäviä viestejä!",
        paragraphs: [
          "Sähköpostiin ja puhelimeen tulee viestejä joka päivä. Suurin osa on tavallisia yhteydenottoja, mutta joukossa voi olla myös huijauksia.",
          "Huijausviestien merkkejä voi oppia huomaamaan. Tällä kurssilla pääset tutkimaan viestejä ja harjoittelemaan, miten niihin kannattaa suhtautua.",
        ],
      },
      {
        heading: "Mitä on tietojenkalastelu?",
        paragraphs: [
          "Tietojenkalastelu tarkoittaa huijausta, jossa sinulta yritetään saada salaisia tietoja. Huijari voi esimerkiksi esiintyä pankin työntekijänä ja pyytää pankkitunnuksiasi.",
          "Huijaus voi tulla sähköpostissa, tekstiviestissä tai sosiaalisessa mediassa. Viestin linkki saattaa johtaa sivulle, joka näyttää aidolta mutta on huijarin tekemä.",
          "Vahvakaan salasana ei suojaa sinua, jos se päätyy huijarille. Mieti siis aina, mihin tietojasi pyydetään.",
        ],
      },
      {
        heading: "Mistä huijausviestin voi tunnistaa?",
        paragraphs: [
          "Huijari saattaa yrittää kiirehtiä sinua. Viestissä voidaan esimerkiksi väittää, että tilisi suljetaan heti, ellet toimi.",
          "Viesti voi muistuttaa paketin saapumisilmoitusta tai läheisen avunpyyntöä. Tuttu aihe saa sen helposti tuntumaan aidolta.",
          "Huijausviestissä voi olla sujuvaa suomea, ja sen kuvat voivat näyttää aidoilta. Älä siis luota pelkkään ulkoasuun. Mieti myös, mitä viestissä pyydetään tekemään.",
        ],
      },
      {
        heading: "Muita epäilyttäviä merkkejä",
        paragraphs: [
          "Yllättävä voitto: Saat viestin arvontavoitosta, vaikka et ole osallistunut arvontaan.",
          "Outo osoite: Viesti näyttää tulevan pankilta, mutta lähettäjän osoite tai viestin linkki näyttää kummalliselta.",
          "Salailu tai outo liite: Sinua kielletään kysymästä neuvoa tai pyydetään avaamaan tiedosto, jota et odottanut.",
        ],
      },
      {
        heading: "Huijari voi myös soittaa",
        paragraphs: [
          "Huijari voi soittaa ja väittää olevansa pankista, poliisista tai muusta luottamuksellisesta palvelusta. Hän saattaa sanoa, että tililläsi on ongelma ja asia pitää hoitaa heti.",
          "Soittaja voi pyytää pankkitunnuksia, vahvistuskoodia tai rahojen siirtämistä ”turvatilille”. Oikea pankki tai poliisi ei pyydä sinua toimimaan näin.",
          "Puhelimessa näkyvä numero voi näyttää tutulta, vaikka soittaja olisi huijari.",
        ],
      },
      {
        heading: "Muista nämä",
        paragraphs: [
          "1. Kiire ja salaisten tietojen pyytäminen ovat varoitusmerkkejä.",
          "2. Aidolta näyttävä viesti tai uskottava puhelu voi olla huijaus.",
          "3. Älä anna salasanoja tai pankkitunnuksia viestin tai puhelun pyynnöstä.",
        ],
      },
    ],
  },
  "financial-fraud": {
    sections: [
      {
        heading: "Tervetuloa pohtimaan luottamusta verkossa!",
        paragraphs: [
          "Verkossa voi tutustua uusiin ihmisiin ja löytää kiinnostavia sijoitustarjouksia. Uusi tuttavuus tai hyvältä kuulostava tarjous voi innostaa.",
          "Huijari voi yrittää päästä lähellesi olemalla ystävällinen ja osoittamalla kiinnostusta. Kun luottamus kasvaa, hän saattaa alkaa pyytää rahaa.",
          "Uusiin ihmisiin ja mahdollisuuksiin voi suhtautua avoimesti. Silti kannattaa tuntea muutama merkki, joka voi paljastaa huijauksen.",
        ],
      },
      {
        heading: "Mitä ovat sijoitushuijaukset?",
        paragraphs: [
          "Sijoitushuijauksessa sinua houkutellaan sijoittamaan rahaa. Sijoitusta ei ehkä ole edes olemassa, vaan rahat menevät huijarille.",
          "Huijari voi esiintyä sijoitusasiantuntijana. Hän saattaa luvata suuria voittoja ilman riskiä tai näyttää keksittyjä tuottolukuja.",
          "Tarjoukseen voi törmätä verkkomainoksessa, sosiaalisessa mediassa tai omissa viesteissä. Huijauksen kohteeksi voi joutua kuka tahansa.",
        ],
      },
      {
        heading: "Mitä ovat romanssihuijaukset?",
        paragraphs: [
          "Romanssihuijauksessa huijari teeskentelee olevansa kiinnostunut läheisestä suhteesta. Todellisuudessa hän yrittää saada sinulta rahaa.",
          "Tuttavuus voi alkaa seuranhakupalvelussa tai sosiaalisessa mediassa. Huijari saattaa käyttää väärää nimeä ja kuvia. Viestittely voi jatkua kuukausia.",
          "Myöhemmin huijari voi pyytää rahaa esimerkiksi matkakuluihin tai äkilliseen hätään. Jos kieltäydyt, hän voi yrittää saada sinut tuntemaan syyllisyyttä.",
        ],
      },
      {
        heading: "Muista nämä",
        paragraphs: [
          "1. Huijarit rakentavat luottamusta ystävällisyydellä ja kehuilla.",
          "2. Jos jokin vaikuttaa liian hyvältä ollakseen totta, se tuskin on totta.",
          "3. Huijauksen kohteeksi voi joutua kuka tahansa.",
          "4. Jos epäilet huijausta, älä maksa lisää. Ota yhteyttä pankkiin ja tee rikosilmoitus tai nettivinkki.",
        ],
      },
      {
        heading: "Kurssin tehtävät",
        characterPortrait: true,
        paragraphs: [
          "Kurssin tehtävissä tapaat Raijan ja hänen ystävänsä Simon. Raija on tutustunut uuteen ihmiseen verkossa. Simo taas on saanut kiinnostavan sijoitustarjouksen.",
          "Pääset auttamaan heitä huomaamaan epäilyttäviä tilanteita ja miettimään, miten niissä kannattaa toimia.",
        ],
      },
    ],
  },
};

export const passwordTheory: TheoryContent = {
  sections: [
    {
      heading: "Miten kaikki salasanat voi muistaa?",
      paragraphs: [
        "Eri palveluihin kertyy helposti monta salasanaa. Niitä kaikkia ei tarvitse muistaa ulkoa.",
        "Apuna voi käyttää esimerkiksi muistivihkoa tai salasanojen hallintaohjelmaa.",
        "Pitkän salasanan voi tehdä myös useasta sanasta. Esimerkiksi ”kello lintu kattila myrsky” voi jäädä mieleen, jos keksit sanoista pienen tarinan. Älä kuitenkaan käytä tätä esimerkkiä omana salasananasi.",
      ],
    },
    {
      heading: "Salasanat paperilla",
      paragraphs: [
        "Salasanat saa kirjoittaa muistiin. Turvallisesti säilytetty vihko on usein parempi vaihtoehto kuin saman lyhyen salasanan käyttäminen kaikkialla.",
        "Pidä vihko kotona turvallisessa paikassa, johon ulkopuoliset eivät pääse käsiksi. Älä jätä salasanoja näkyville esimerkiksi tietokoneen viereen.",
      ],
    },
    {
      heading: "Salasanojen hallintaohjelmat",
      paragraphs: [
        "Salasanojen hallintaohjelma pitää salasanasi tallessa yhdessä paikassa. Se voi myös keksiä sinulle uusia, vahvoja salasanoja.",
        "Hallintaohjelmaan pääsee yleensä yhdellä pääsalasanalla. Sen kannattaa olla erityisen vahva ja vain tätä ohjelmaa varten.",
        "Salasanoja voi tallentaa myös verkkoselaimeen, kuten Chromeen tai Edgeen. Yhteen selaimeen tallennetut salasanat eivät yleensä näy itsestään toisessa selaimessa.",
      ],
    },
    {
      heading: "Kaksivaiheinen tunnistautuminen",
      paragraphs: [
        "Kaksivaiheinen tunnistautuminen tarkoittaa, että pelkkä salasana ei riitä kirjautumiseen. Palvelu voi pyytää lisäksi esimerkiksi puhelimeesi lähetetyn koodin.",
        "Tämä lisäsuoja kannattaa ottaa käyttöön etenkin sähköpostissa. Jos puhelimeesi tulee kirjautumispyyntö, jota et ole itse tehnyt, älä hyväksy sitä. Pidä myös vahvistuskoodit omana tietonasi.",
      ],
    },
    {
      heading: "Kirjautuminen ilman salasanaa",
      paragraphs: [
        "Osa palveluista tarjoaa pääsyavaimen. Sen avulla voit kirjautua ilman, että kirjoitat salasanaa.",
        "Voit esimerkiksi käyttää puhelimen sormenjälkeä, kasvojentunnistusta tai lukituskoodia. Pääsyavaimet eivät vielä ole käytössä kaikissa palveluissa.",
      ],
    },
    {
      heading: "Muista nämä",
      paragraphs: [
        "1. Kaikkia salasanoja ei tarvitse muistaa ulkoa. Voit säilyttää ne turvallisesti vihossa tai hallintaohjelmassa.",
        "2. Suojaa tärkeät tilit myös toisella varmistuksella, jos palvelu tarjoaa sitä.",
        "3. Älä hyväksy kirjautumispyyntöä tai kerro koodia, jos et itse ole kirjautumassa.",
      ],
    },
  ],
};

export const phishingTheory: TheoryContent = {
  sections: [
    {
      heading: "Kun saat epäilyttävän viestin",
      paragraphs: [
        "Jos viesti tuntuu oudolta, pysähdy hetkeksi. Älä avaa sen linkkejä tai liitteitä äläkä vastaa viestiin.",
        "Jos viesti väittää tulevansa pankilta tai muulta palvelulta, tarkista asia sen omasta sovelluksesta tai ennestään tutulta verkkosivulta.",
        "Jos viesti näyttää tulevan läheiseltäsi, soita hänen tuttuun numeroonsa. Ellet saa häntä kiinni, voit kysyä myös yhteiseltä tutulta. Älä lähetä rahaa ennen kuin olet varmistanut pyynnön aitouden.",
      ],
    },
    {
      heading: "Entä jos olet jo antanut tietojasi?",
      paragraphs: [
        "Jos annoit salasanasi huijaussivulle, vaihda se heti oikeassa palvelussa. Vaihda se myös kaikkialla muualla, missä käytit samaa salasanaa.",
        "Jos annoit pankkitunnuksia tai korttitietoja tai lähetit rahaa, soita heti pankkiisi. Käytä pankin virallista numeroa. Jos olet joutunut rikoksen kohteeksi, tee rikosilmoitus tai anna nettivinkki poliisille.",
        "Huijausviestistä voi kertoa myös Traficomin Kyberturvallisuuskeskukselle. Rikosuhripäivystyksestä (RIKU) saat neuvoja ja tukea.",
      ],
    },
    {
      heading: "Miten toimia epäilyttävässä puhelussa?",
      paragraphs: [
        "Jos soittaja pyytää pankkitunnuksia, rahansiirtoa tai lupaa käyttää laitettasi etänä, katkaise puhelu. Älä anna tunnuksia tai asenna ohjelmia hänen ohjeidensa mukaan.",
        "Jos soittaja kertoo olevansa pankista tai viranomaiselta, voit tarkistaa asian itse. Etsi oikea puhelinnumero muualta kuin soittajan antamasta viestistä ja soita siihen.",
      ],
    },
    {
      heading: "Huijausta ei tarvitse hävetä",
      paragraphs: [
        "Huijaukset voivat olla hyvin uskottavia. Niihin voi langeta kuka tahansa, eikä tapahtunutta tarvitse hävetä.",
        "Voit kertoa tapahtuneesta läheiselle tai muulle ihmiselle, johon luotat. Yhdessä on usein helpompi selvittää, mitä seuraavaksi kannattaa tehdä.",
        "Rikosilmoitus tai nettivinkki voi auttaa poliisia selvittämään tapahtunutta ja tunnistamaan muitakin huijauksia.",
      ],
    },
    {
      heading: "Muista nämä",
      paragraphs: [
        "1. Jos viesti tai puhelu tuntuu epäilyttävältä, älä toimi kiireessä. Tarkista asia itse oikeasta palvelusta.",
        "2. Jos annoit pankkitietoja tai rahaa, ota heti yhteyttä pankkiisi.",
        "3. Kerro tapahtuneesta ja pyydä apua. Huijausta ei tarvitse hävetä.",
      ],
    },
  ],
};

export const investmentTheory: TheoryContent = {
  sections: [
    {
      heading: "Miksi sijoitushuijaus voi onnistua?",
      paragraphs: [
        "Moni toivoo saavansa säästöilleen hyvää tuottoa. Huijari voi vedota tähän ja väittää, että tarjolla on ainutlaatuinen tilaisuus.",
        "Huijari voi olla ystävällinen ja auttaa alkuun sijoittamisessa. Kun hänestä syntyy luotettava vaikutelma, epäilyttävät asiat voivat jäädä huomaamatta.",
        "Huijauksen kohteeksi voi joutua myös kokenut sijoittaja. Siksi tarjousta kannattaa tarkastella huolella, vaikka sijoittaminen olisi tuttua.",
      ],
    },
    {
      heading: "Mistä sijoitushuijauksen voi tunnistaa?",
      paragraphs: [
        "Huijari voi hoputtaa sinua päättämään heti. Hän saattaa esimerkiksi sanoa, että tarjous päättyy tänään.",
        "Epäilyttävää on myös se, jos sijoituksen riskeistä ei kerrota. Tarjoaja voi vältellä kysymyksiä tai pyytää sinua pitämään tarjouksen salassa.",
        "Mainos ja verkkosivu voivat näyttää täysin aidoilta. Huijari saattaa jopa tehdä tekoälyllä videon, jossa tunnettu henkilö näyttää suosittelevan sijoitusta. Pelkkä ulkoasu ei siis todista tarjousta luotettavaksi.",
      ],
    },
    {
      heading: "Miten sijoitushuijaus etenee?",
      paragraphs: [
        "Aluksi huijari voi pyytää sijoittamaan vain pienen summan. Verkkosivulla rahasi näyttävät kasvavan, vaikka luvut olisivat keksittyjä.",
        "Kun sijoitus näyttää tuottavan, huijari pyytää lisää rahaa. Hän saattaa myös antaa sinun nostaa pienen summan, jotta luottaisit palveluun.",
        "Kun haluat rahasi takaisin, huijari voikin vaatia ensin uutta maksua tai veroa. Sen tarkoitus on saada sinulta vielä lisää rahaa.",
      ],
    },
    {
      heading: "Mistä saat apua sijoitushuijaukseen?",
      paragraphs: [
        "Jos epäilet sijoitushuijausta, älä maksa enää mitään. Jos olet jo lähettänyt rahaa, ota heti yhteyttä pankkiisi sen virallisesta numerosta.",
        "Tee rikosilmoitus tai nettivinkki poliisille ja säilytä viestit sekä maksutositteet. Ole varovainen, jos joku lupaa saada rahasi takaisin maksua vastaan. Sekin voi olla huijaus.",
        "Jos annoit huijarille salasanan, vaihda se oikeassa palvelussa ja myös muualla, jos olet käyttänyt samaa salasanaa. Voit puhua tapahtuneesta läheiselle. Myös Rikosuhripäivystys (RIKU) auttaa.",
      ],
    },
    {
      heading: "Muista nämä",
      paragraphs: [
        "1. Suuret tuottolupaukset ilman riskejä ja sijoittamisen salailu muilta ovat varoitusmerkkejä.",
        "2. Aidolta näyttävä sivu tai tunnetun henkilön kuva ei todista sijoitusta luotettavaksi.",
      ],
    },
  ],
};

export const romanceTheory: TheoryContent = {
  sections: [
    {
      heading: "Miksi romanssihuijaus voi onnistua?",
      paragraphs: [
        "Kun tutustut uuteen ihmiseen, on luonnollista ajatella hänestä hyvää. Huijari voi käyttää tätä luottamusta hyväkseen ja osoittaa sinulle paljon huomiota.",
        "Hän voi lähettää viestejä pitkään, kehua sinua ja puhua yhteisestä tulevaisuudesta. Suhde alkaa helposti tuntua läheiseltä ja tärkeältä.",
        "Uusi tuttavuus voi tuntua erityisen tärkeältä esimerkiksi silloin, kun elämässä kaipaa seuraa. Huijari voi käyttää tätäkin tunnetta hyväkseen.",
      ],
    },
    {
      heading: "Mistä romanssihuijauksen voi tunnistaa?",
      paragraphs: [
        "Uusi tuttavuus saattaa puhua rakkaudesta jo hyvin pian. Hänen tarinansa voi muuttua, tai sovitut tapaamiset peruuntuvat kerta toisensa jälkeen.",
        "Huijari saattaa pyytää pitämään suhteen tai rahapyynnöt salassa. Hän voi myös suuttua tai painostaa sinua, jos et suostu hänen pyyntöihinsä.",
        "Kuvat ja videotkin voidaan tehdä tekoälyllä. Yksi outo asia ei kuitenkaan vielä tarkoita huijausta. Kiinnitä huomiota siihen, mitä kaikkea suhteessa tapahtuu.",
      ],
    },
    {
      heading: "Millaisia rahapyyntöjä huijari voi esittää?",
      paragraphs: [
        "Huijari voi kertoa sairastuneensa tai tarvitsevansa rahaa yhteiseen tapaamiseen. Uusia rahapyyntöjä saattaa tulla yhä uudelleen.",
        "Huijari saattaa pyytää lahjakorttia. Jos lähetät hänelle kortin koodin, hän voi käyttää sen arvon ilman itse korttia. Lahjakorttien käyttöä on vaikeampaa jäljittää tilisiirtoihin verrattuna.",
        "Joskus huijari suosittelee myös sijoitusta. Jos kieltäydyt antamasta rahaa, hän saattaa väittää, ettet välitä hänestä tarpeeksi.",
      ],
    },
    {
      heading: "Mistä saat apua romanssihuijaukseen?",
      paragraphs: [
        "Romanssihuijauksessa voi menettää rahaa ja samalla tärkeältä tuntuneen ihmissuhteen. Vaikka toinen ei ollut rehellinen, sinun tunteesi ovat voineet olla aivan aitoja.",
        "Jos epäilet huijausta, lopeta yhteydenpito ja säilytä viestit. Jos lähetit rahaa, soita heti pankkiisi ja tee rikosilmoitus tai nettivinkki poliisille. Jos annoit salasanoja, vaihda ne myös muissa palveluissa, joissa käytät samaa salasanaa.",
        "Tapahtunutta ei tarvitse hävetä tai selvittää yksin. Voit puhua läheisen kanssa tai pyytää apua Rikosuhripäivystyksestä (RIKU). Myös Nettideittiturvan sivuilta löytyy maksutonta tukea.",
      ],
    },
    {
      heading: "Muista nämä",
      paragraphs: [
        "1. Pitkä viestittely tai aidolta näyttävät kuvat eivät yksin todista, että uusi tuttavuus on rehellinen.",
        "2. Toistuvat rahapyynnöt, salailu ja painostus ovat syitä pysähtyä miettimään suhdetta.",
      ],
    },
  ],
};
