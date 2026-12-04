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
          "Sähköpostiisi voi tulla viestejä läheisiltä ja eri palveluista. Sen kautta voit myös vaihtaa monien palveluiden unohtuneita salasanoja.",
          "Joihinkin palveluihin voi myös kirjautua suoraan esimerkiksi Google-tilin tunnuksilla. Jos sähköpostitilisi salasana on heikko, se voi vaarantaa turvallisuutesi muilla sivustoilla.",
          "Jos joku pääsee sähköpostitiliisi käsiksi, hän voi yrittää päästä myös muihin palveluihisi. Siksi sähköpostin salasanaan kannattaa kiinnittää erityistä huomiota. Älä käytä sitä muualla.",
        ],
      },
      {
        heading: "Millainen on hyvä salasana?",
        paragraphs: [
          "Hyvä salasana on pitkä ja vaikea arvata. Pyri vähintään 15 merkkiin.",
          "Vältä helposti arvattavia tietoja, kuten omaa nimeäsi tai syntymäaikaasi. Valitse myös eri salasana jokaiselle sivustolle.",
          "Voit yhdistää useita sanoja, jotka eivät liity toisiinsa. Näin saat pitkän salasanan, jonka voit silti muistaa.",
          "Salasanassa voi käyttää myös numeroita, isoja kirjaimia ja erikoismerkkejä. Jos sivusto ei hyväksy välilyöntejä, voit erottaa sanat esimerkiksi väliviivoilla.",
        ],
      },
      {
        heading: "Muista nämä:",
        paragraphs: [
          "1. Valitse pitkät salasanat, joita on vaikea arvata.",
          "2. Käytä eri salasanaa jokaisella sivustolla.",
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
          "Sähköpostiin ja puhelimeen voi tulla viestejä joka päivä. Suurin osa on tavallisia yhteydenottoja, mutta joukossa voi olla myös huijauksia.",
          "Tällä kurssilla opit tunnistamaan epäilyttäviä viestejä ja harjoittelet, miten niiden kanssa kannattaa toimia. Jo muutaman huijauksen merkin tunnistaminen voi auttaa sinua asioimaan verkossa turvallisemmin.",
        ],
      },
      {
        heading: "Mitä on tietojenkalastelu?",
        paragraphs: [
          "Tietojenkalastelu, englanniksi phishing, tarkoittaa huijausta, jossa sinulta yritetään saada salaisia tietoja. Huijari voi esimerkiksi esiintyä pankin työntekijänä ja pyytää pankkitunnuksiasi.",
          "Tietojenkalastelun nimi tulee siitä, että huijarit käyttävät kalastajien tapaan syöttiä napatakseen kohteensa. Syöttinä toimii viesti, jolla huijari yrittää saada sinut toimimaan ohjeidensa mukaan.",
          "Huijausviestejä voi tulla esimerkiksi sähköpostiin, tekstiviesteihin tai sosiaalisen median kautta. Viestin linkki saattaa johtaa sivulle, joka näyttää aidolta mutta on huijarin tekemä. Sivulla voidaan pyytää esimerkiksi salasanaasi tai pankkitunnuksiasi.",
          "Vahvakaan salasana ei suojaa sinua, jos se päätyy huijarille. Mieti siis aina, mihin tietojasi pyydetään.",
        ],
      },
      {
        heading: "Mistä huijausviestin voi tunnistaa?",
        paragraphs: [
          "Huijari saattaa yrittää saada sinut kiirehtimään. Viestissä voidaan esimerkiksi väittää, että tilisi suljetaan pian tai heti, ellet toimi viestin ohjeiden mukaan.",
          "Viesti voi muistuttaa paketin saapumisilmoitusta tai läheisen avunpyyntöä. Tuttu ja ajankohtainen aihe saa sen helposti tuntumaan aidolta.",
          "Tekoälyn avulla huijarit voivat kirjoittaa sujuvia viestejä ja luoda aidolta näyttäviä verkkosivuja. Huijausta ei siis voi enää tunnistaa kirjoitusvirheistä yhtä helposti kuin ennen. Mieti myös, mitä viestissä pyydetään tekemään.",
        ],
      },
      {
        heading: "Muita epäilyttäviä merkkejä",
        paragraphs: [
          "Odottamaton tapahtuma: Voit saada viestin arvontavoitosta, vaikka et ole osallistunut arvontaan. Myös paketin saapumisilmoitus voi herättää epäilyksen, jos ei ole itse tilannut verkosta mitään.",
          "Outo osoite: Viesti näyttää tulevan pankilta, mutta lähettäjän osoite tai viestin linkki näyttää kummalliselta. Esimerkiksi \"microsoft.com\" -> \"rnicrosoft.com\".",
          "Epäilyttävä linkki: Linkki voi johtaa eri sivulle kuin viestissä kerrotaan. Luotettavalta näyttävä linkki ei siis aina vie sille verkkosivulle kuin se antaa ymmärtää.",
          "Odottamaton liite: Viestin mukana voi tulla tiedosto, jonka avaaminen voi asentaa haittaohjelman laitteellesi. Älä avaa epäilyttävän viestin liitteitä.",
          "Salailu: Huijari voi yrittää estää sinua kysymästä neuvoa muilta. Näin hän yrittää estää huijauksen paljastumisen.",
        ],
      },
      {
        heading: "Huijari voi myös soittaa",
        paragraphs: [
          "Huijari voi soittaa ja väittää olevansa pankista, poliisista tai muusta luotettavasta palvelusta. Hän saattaa sanoa, että tililläsi on ongelma ja asia pitää hoitaa heti.",
          "Soittaja voi pyytää pankkitunnuksia, vahvistuskoodia tai rahojen siirtämistä ”turvatilille”. Oikea pankki tai poliisi ei pyydä sinua toimimaan näin.",
          "Puhelimessa näkyvä numero voi näyttää tutulta, vaikka soittaja olisi huijari.",
        ],
      },
      {
        heading: "Muista nämä:",
        paragraphs: [
          "1. Kiireen tunne ja salaisten tietojen pyytäminen ovat huijausviestin varoitusmerkkejä.",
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
          "Huijari voi esiintyä sijoitusasiantuntijana tai muuna uskottavana tahona. Hän saattaa luvata suuria voittoja ilman riskiä tai näyttää keksittyjä tuottolukuja.",
          "Tarjoukseen voi törmätä verkkomainoksessa, sosiaalisessa mediassa tai esimerkiksi sähköpostiviestissä. Huijauksen kohteeksi voi joutua kuka tahansa.",
        ],
      },
      {
        heading: "Mitä ovat romanssihuijaukset?",
        paragraphs: [
          "Romanssihuijauksessa huijari teeskentelee olevansa kiinnostunut läheisestä suhteesta. Todellisuudessa hän yrittää saada sinulta rahaa.",
          "Tuttavuus voi alkaa seuranhakupalvelussa tai sosiaalisessa mediassa. Huijari saattaa käyttää väärää nimeä ja kuvia tai kertoa itsestään keksittyjä tietoja, kuten ammatin. Viestittely voi jatkua kuukausia ennen ensimmäistä rahapyyntöä.",
          "Myöhemmin huijari voi pyytää rahaa esimerkiksi matkakuluihin tai äkilliseen hätään. Jos kieltäydyt, hän voi yrittää saada sinut tuntemaan syyllisyyttä.",
        ],
      },
      {
        heading: "Muista nämä:",
        paragraphs: [
          "1. Huijarit rakentavat luottamusta ystävällisyydellä, kehuilla ja houkuttelevilla lupauksilla.",
          "2. Huijauksen kohteeksi voi joutua kuka tahansa.",
          "3. Jos jokin vaikuttaa liian hyvältä ollakseen totta, siihen kannattaa suhtautua varauksella.",
        ],
      },
      {
        heading: "Kurssin tehtävät",
        characterPortrait: true,
        paragraphs: [
          "Kurssin tehtävissä tapaat Raijan ja hänen ystävänsä Simon. Raija on tutustunut uuteen ihmiseen verkossa. Simo taas on saanut kiinnostavan sijoitustarjouksen.",
          "Pääset auttamaan heitä tunnistamaan verkossa tapahtuvia epäilyttäviä tilanteita ja miettimään, miten niissä kannattaa toimia.",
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
        "Pidä vihko kotona turvallisessa paikassa, johon ulkopuoliset eivät pääse käsiksi. Älä jätä salasanoja näkyville esimerkiksi tietokoneen viereen. Älä myöskään säilytä salasanoja esimerkiksi kannettavan tietokoneen kansien välissä.",
      ],
    },
    {
      heading: "Salasanojen hallintaohjelmat",
      paragraphs: [
        "Salasanojen hallintaohjelma pitää salasanasi tallessa yhdessä paikassa. Se voi luoda sinulle uusia, vahvoja salasanoja ja täyttää niitä automaattisesti kirjautuessasi eri sivustoille.",
        "Salasanojen hallintaohjelmaan kirjaudutaan yleensä yhdellä pääsalasanalla. Valitse erityisen vahva pääsalasana, jota et käytä missään muussa palvelussa.",
        "Salasanoja voi tallentaa myös verkkoselaimeen, kuten Chromeen tai Edgeen. Yhteen selaimeen tallennetut salasanat eivät yleensä näy itsestään toisessa selaimessa.",
        "Valitse tunnettu ja luotettava salasanojen hallintaohjelma. Jos et tiedä, mikä ohjelma sopisi sinulle, voit pyytää valintaan apua esimerkiksi läheiseltä tai etsiä verkosta neuvoja."
      ],
    },
    {
      heading: "Kaksivaiheinen tunnistautuminen",
      paragraphs: [
        "Kaksivaiheinen tunnistautuminen tarkoittaa, että pelkkä salasana ei riitä kirjautumiseen. Palvelu voi pyytää lisäksi esimerkiksi puhelimeesi lähetetyn koodin.",
        "Tämä lisäsuoja kannattaa ottaa käyttöön etenkin sähköpostissa. Jos puhelimeesi tulee kirjautumispyyntö, jota et ole itse tehnyt, älä hyväksy sitä. Älä myöskään kerro vahvistuskoodeja muille.",
      ],
    },
    {
      heading: "Kirjautuminen ilman salasanaa",
      paragraphs: [
        "Osa verkkopalveluista tarjoaa pääsyavaimen. Sen avulla voit kirjautua ilman, että kirjoitat salasanaa.",
        "Voit esimerkiksi käyttää puhelimen sormenjälkeä, kasvojentunnistusta tai lukituskoodia. Pääsyavaimet eivät vielä ole käytössä kaikissa palveluissa.",
      ],
    },
    {
      heading: "Muista nämä:",
      paragraphs: [
        "1. Kaikkia salasanoja ei tarvitse muistaa ulkoa. Voit säilyttää ne turvallisesti vihossa tai salasanojen hallintaohjelmassa.",
        "2. Suojaa tärkeät tilit myös kaksivaiheisella tunnistautumisella, jos sellainen on käytettävissä.",
        "3. Älä hyväksy kirjautumispyyntöä tai syötä kirjautumiskoodia, jos et itse ole kirjautumassa.",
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
        "Jos viesti väittää tulevansa pankilta tai muulta palvelulta, tarkista asia sen omasta sovelluksesta tai ennestään tutulta verkkosivulta. Voit myös siirtyä tutulle verkkosivulle esimerkiksi selaimen kirjanmerkin kautta.",
        "Jos viesti näyttää tulevan läheiseltäsi, soita hänen tuttuun numeroonsa. Ellet saa häneen yhteyttä, voit kysyä myös yhteiseltä tutulta. Älä lähetä rahaa ennen kuin olet varmistanut pyynnön aitouden.",
        "Sähköpostissa voit yleensä merkitä epäilyttävän viestin roskapostiksi tai tietojenkalasteluksi. Näin sähköposti voi oppia tunnistamaan vastaavia viestejä jatkossa.",
      ],
    },
    {
      heading: "Entä jos olet jo antanut tietojasi?",
      paragraphs: [
        "Jos annoit salasanasi huijaussivulle, vaihda se heti kyseisen palvelun oikeilla verkkosivuilla. Vaihda se myös kaikkialla muualla, missä käytit samaa salasanaa.",
        "Jos annoit pankkitunnuksia tai korttitietoja tai lähetit rahaa, soita heti pankkiisi, sillä pankki voi auttaa estämään tunnustesi tai maksukorttisi väärinkäytön. Käytä pankin virallista numeroa. Jos olet joutunut rikoksen kohteeksi, tee rikosilmoitus tai anna nettivinkki poliisille.",
        "Huijausviestistä voi kertoa myös Traficomin Kyberturvallisuuskeskukselle. Rikosuhripäivystyksestä (RIKU) saat neuvoja ja tukea.",
      ],
    },
    {
      heading: "Miten toimia epäilyttävässä puhelussa?",
      paragraphs: [
        "Jos soittaja pyytää pankkitunnuksia, rahansiirtoa tai lupaa käyttää laitettasi etänä, katkaise puhelu. Älä anna tunnuksia tai asenna ohjelmia hänen ohjeidensa mukaan.",
        "Jos soittaja kertoo olevansa pankista tai muusta viranomaispalvelusta, voit tarkistaa asian itse. Etsi oikea puhelinnumero muualta kuin soittajan antamasta viestistä ja soita siihen.",
      ],
    },
    {
      heading: "Huijatuksi joutumista ei tarvitse hävetä",
      paragraphs: [
        "Huijaukset voivat olla hyvin uskottavia. Niihin voi langeta kuka tahansa, eikä tapahtunutta tarvitse hävetä.",
        "Voit kertoa tapahtuneesta läheiselle tai muulle ihmiselle, johon luotat. Yhdessä on usein helpompi selvittää, mitä seuraavaksi kannattaa tehdä. Läheinen voi auttaa esimerkiksi salasanojen vaihtamisessa tai rikosilmoituksen tai nettivinkin tekemisessä.",
        "Rikosilmoitus tai nettivinkki voi auttaa poliisia selvittämään tapahtunutta ja tunnistamaan muitakin huijauksia.",
      ],
    },
    {
      heading: "Muista nämä:",
      paragraphs: [
        "1. Jos viesti tai puhelu tuntuu epäilyttävältä, älä toimi kiireessä. Tarkista asia itse palvelun omasta sovelluksesta tai tutulta verkkosivulta.",
        "2. Jos annoit pankkitietoja tai rahaa, ota heti yhteyttä pankkiisi ja tee nettivinkki tai rikosilmoitus poliisille.",
        "3. Kerro tapahtuneesta ja pyydä apua. Huijauksen kohteeksi joutumista ei tarvitse hävetä.",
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
        "Huijausten tunnistamista voi vaikeuttaa myös liiallinen luottamus omiin taitoihin: jos itse uskoo tunnistavansa huijaukset helposti, saattaa kiinnittää vähemmän huomiota epäilyttäviin merkkeihin.",
      ],
    },
    {
      heading: "Mistä sijoitushuijauksen voi tunnistaa?",
      paragraphs: [
        "Huijari voi hoputtaa sinua päättämään heti. Hän saattaa esimerkiksi sanoa, että tarjous on voimassa vain rajoitetun ajan.",
        "Epäilyttävää on myös se, jos sijoituksen riskeistä ei kerrota. Tarjoaja voi vältellä kysymyksiä tai pyytää sinua pitämään tarjouksen salassa.",
        "Sijoituskohteen mainos ja verkkosivu voivat näyttää täysin aidoilta. Huijari saattaa jopa tehdä tekoälyllä videon, jossa tunnettu henkilö näyttää suosittelevan sijoitusta. Pelkkä siisti ulkoasu ei siis todista tarjousta luotettavaksi.",
        "Sijoituksen tarjoajan ystävällisyys ei kuitenkaan yksin ole merkki huijauksesta: tarkastele sijoitustarjousta ja sen esittäjän toimintaa kokonaisuutena."
      ],
    },
    {
      heading: "Miten sijoitushuijaus etenee?",
      paragraphs: [
        "Aluksi huijari voi pyytää sijoittamaan vain pienen summan. Verkkosivulla sijoituksesi arvo voi näyttää kasvavan, vaikka luvut olisivat keksittyjä.",
        "Kun sijoitus näyttää tuottavan, huijari pyytää lisää rahaa. Hän saattaa myös antaa sinun nostaa pienen summan, jotta luottaisit sijoituskohteeseen.",
        "Kun haluat rahasi takaisin, huijari voikin vaatia ensin uutta maksua tai veroa. Sen tarkoitus on saada sinulta vielä lisää rahaa.",
      ],
    },
    {
      heading: "Mistä saat apua sijoitushuijaukseen?",
      paragraphs: [
        "Jos epäilet sijoitushuijausta, älä maksa huijarille enää lisää rahaa. Lopeta myös yhteydenpito epäiltyyn huijariin. Jos olet jo lähettänyt rahaa, ota heti yhteyttä pankkiisi sen virallisesta numerosta.",
        "Tee rikosilmoitus tai nettivinkki poliisille ja säilytä viestit sekä todisteet maksuista. Ole varovainen, jos sinulle luvataan antaa rahasi takaisin maksua vastaan. Sekin voi olla huijaus.",
        "Jos annoit huijarille salasanasi, vaihda se heti palvelun oikeilla verkkosivuilla tai sovelluksessa. Vaihda salasana myös muilla sivustoilla, joilla olet käyttänyt samaa salasanaa.",
        "Sijoitushuijaus voi aiheuttaa rahallisen menetyksen lisäksi pettymystä ja huolta. Tapahtunutta ei tarvitse hävetä tai selvittää yksin. Voit puhua tapahtuneesta läheiselle. Avun pyytäminen on järkevää. Myös Rikosuhripäivystys (RIKU) auttaa.",
      ],
    },
    {
      heading: "Muista nämä:",
      paragraphs: [
        "1. Suuret tuottolupaukset ilman riskejä, hoputtaminen ja sijoittamisen salailu muilta ovat huijauksen varoitusmerkkejä.",
        "2. Aidolta näyttävä sijoitussivusto tai tunnetun henkilön kuva ei todista sijoituskohdetta luotettavaksi.",
        "3. Jos epäilet huijausta, älä maksa lisää. Jos olet jo lähettänyt rahaa, ota mahdollisimman pian yhteyttä pankkiisi."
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
        "Hän voi lähettää viestejä pitkään, kehua sinua, lähettää sinulle lahjoja ja puhua yhteisestä tulevaisuudesta. Suhde alkaa helposti tuntua läheiseltä ja tärkeältä.",
        "Uusi tuttavuus voi tuntua erityisen tärkeältä esimerkiksi silloin, kun elämässä kaipaa seuraa. Huijari voi käyttää tätäkin tunnetta hyväkseen.",
      ],
    },
    {
      heading: "Mistä romanssihuijauksen voi tunnistaa?",
      paragraphs: [
        "Uusi tuttavuus saattaa puhua rakkaudesta jo hyvin pian tai vaatia sinulta jatkuvaa yhteydenpitoa. Hänen tarinansa voi muuttua, tai sovitut tapaamiset peruuntuvat kerta toisensa jälkeen.",
        "Huijari saattaa pyytää pitämään suhteen tai rahapyynnöt salassa. Hän voi myös suuttua tai painostaa sinua, jos et suostu hänen pyyntöihinsä.",
        "Kuvat ja videotkin voidaan tehdä tekoälyllä. Yksi outo asia ei kuitenkaan heti tarkoita huijausta. Tärkeämpää on kiinnittää huomiota siihen, mitä suhteessa tapahtuu kokonaisuutena. Kiinnitä myös huomiota siihen, miten uusi tuttavuus suhtautuu kysymyksiisi ja päätöksiisi.",
      ],
    },
    {
      heading: "Millaisia rahapyyntöjä huijari voi esittää?",
      paragraphs: [
        "Huijari voi kertoa sairastuneensa tai tarvitsevansa rahaa johonkin, esimerkiksi yhteiseen tapaamiseen. Uusia rahapyyntöjä saattaa tulla yhä uudelleen. Jos kieltäydyt antamasta rahaa, hän saattaa väittää, ettet välitä hänestä tarpeeksi.",
        "Huijari saattaa pyytää lahjakorttia. Jos lähetät hänelle kortin koodin, hän voi käyttää sen arvon ilman itse korttia. Lahjakorteilla tehtyjä maksuja voi olla vaikeampi jäljittää kuin tilisiirtoja.",
        "Joskus huijari voi myös houkutella uutta tuttavuuttaan sijoittamaan rahaa hänen suosittelemaansa sijoituskohteeseen. Tällöin romanssihuijaus yhdistyy sijoitushuijaukseen, jossa luottamusta ja läheistä suhdetta käytetään sijoittamiseen houkuttelemisessa.",
      ],
    },
    {
      heading: "Mistä saat apua romanssihuijaukseen?",
      paragraphs: [
        "Romanssihuijauksessa voi menettää rahaa ja samalla tärkeältä tuntuneen ihmissuhteen. Vaikka toinen ei ollut rehellinen, sinun tunteesi ovat voineet olla aitoja.",
        "Jos epäilet huijausta, lopeta yhteydenpito ja säilytä viestit. Jos lähetit rahaa, soita heti pankkiisi ja tee rikosilmoitus tai nettivinkki poliisille. Jos annoit huijarille salasanasi, vaihda se heti palvelun oikeilla verkkosivuilla tai sovelluksessa. Vaihda salasana myös muissa palveluissa, joissa olet käyttänyt samaa salasanaa.",
        "Tapahtunutta ei tarvitse hävetä tai selvittää yksin. Voit puhua läheisen kanssa tai pyytää apua Rikosuhripäivystyksestä (RIKU). Myös Nettideittiturvan sivuilta löytyy maksutonta tukea. Huijauksesta on mahdollista toipua, vaikka se veisi aikaa.",
      ],
    },
    {
      heading: "Muista nämä:",
      paragraphs: [
        "1. Pitkä viestittely tai aidolta näyttävät kuvat eivät yksin todista uutta tuttavuutta rehelliseksi.",
        "2. Toistuvat rahapyynnöt, salailu, syyllistäminen ja painostaminen ovat syitä pysähtyä miettimään suhdetta.",
        "3. Jos epäilet huijausta, älä lähetä lisää rahaa. Kerro tilanteesta ihmiselle, johon luotat."
      ],
    },
  ],
};
