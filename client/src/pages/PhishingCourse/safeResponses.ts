export const safeResponseScenarios = [
  {
    sender: "Oma kirjasto",
    address: "lainat@kirjaston-asiointi.fi",
    subject: "Muistutus avoimesta kirjastomaksusta",
    time: "Tänään klo 10.15",
    paragraphs: [
      "Hei,",
      'Lainaamasi kirjan "English for Beginners" palautus on myöhässä. Avoin myöhästymismaksu on 4,80 euroa.',
      "Voit tarkistaa ja maksaa maksun alla olevasta linkistä.",
      "Ystävällisin terveisin, kirjaston asiakaspalvelu",
    ],
    link: "Maksa",
    questions: [
      {
        prompt: "Saat kirjaston nimissä maksumuistutuksen. Mitä teet ensin?",
        choices: [
          {
            label: "Maksan laskun viestin linkistä.",
            feedback: "Pienikin maksu kannattaa tarkistaa ennen maksamista.",
            correct: false,
          },
          {
            label:
              "Tarkistan maksun kirjaston omilta verkkosivuilta tai käyn kirjastossa.",
            feedback:
              "Oikein. Kirjastosta saat tiedon siitä, onko sinulla maksettavaa.",
            correct: true,
          },
        ],
      },
      {
        prompt:
          "Kirjaston verkkosivujen ja kirjaston työntekijän mukaan laina on ajallaan eikä maksua ole. Mitä teet viestille?",
        choices: [
          {
            label: "Merkitsen viestin roskapostiksi.",
            feedback: "Oikein. Kirjasto vahvisti, ettei maksupyyntö ole aito.",
            correct: true,
          },
          {
            label: "Maksan laskun varmuuden vuoksi.",
            feedback:
              "Tarkistit asian kirjastosta. Sinulla ei ole maksettavaa tästä lainasta.",
            correct: false,
          },
        ],
      },
    ],
  },
  {
    channel: "sms",
    sender: "Tuntematon numero",
    address: "leena@hirvonen44.fi",
    subject: "Voisitko auttaa laskun kanssa?",
    time: "Tänään klo 11.02",
    paragraphs: [
      "Hei!",
      "Verkkopankkini ei toimi. Voisitko maksaa puolestani 85 euron laskun tänään? Maksan sinulle takaisin huomenna.",
      "Minulla on uusi numero. Soita tähän, niin annan laskun tiedot.",
      "Terveisin, ystäväsi Leena Hirvonen",
    ],
    questions: [
      {
        prompt: "Leena pyytää sinua soittamaan uuteen numeroon. Mitä teet?",
        choices: [
          {
            label: "Soitan Leenan numeroon, jonka kautta olet aiemmin ollut häneen yhteydessä.",
            feedback:
              "Oikein. Voit kysyä Leenalta tutusta numerosta, lähettikö hän pyynnön.",
            correct: true,
          },
          {
            label: "Soitan viestissä lukevaan uuteen numeroon.",
            feedback:
              "Viestissä annetussa numerossa voi vastata joku muu kuin Leena.",
            correct: false,
          },
        ],
      },
      {
        prompt: "Leena ei vastaa tutusta numerostaan. Mitä teet nyt?",
        choices: [
          {
            label:
              "Odotan, kunnes tavoitan Leenan ja voin kysyä häneltä laskusta.",
            feedback:
              "Oikein. Lasku voi odottaa, kunnes saat tietää, pyysikö Leena oikeasti apuasi.",
            correct: true,
          },
          {
            label: "Maksan laskun Leenan puolesta.",
            feedback: "Et vielä tiedä, kuka maksua pyysi.",
            correct: false,
          },
          {
            label: "Merkitsen viestin roskapostiksi.",
            feedback:
              "Leena voi olla varattu. Vastaamaton puhelu ei vielä kerro, kuka viestin lähetti.",
            correct: false,
          },
        ],
      },
    ],
  },
  {
    sender: "Oma kirjasto",
    address: "lainat@kirjaston-asiointi.fi",
    subject: "Muistutus myöhässä olevasta lainasta",
    time: "Tänään klo 12.30",
    paragraphs: [
      "Hei,",
      'Lainaamasi kirjan "Linnut ja Metsäretket" palautus on myöhässä. Avoin myöhästymismaksu on 2,00 euroa.',
      "Voit tarkistaa lainasi ja maksusi kirjaston verkkopalvelussa.",
      "Ystävällisin terveisin, kirjaston asiakaspalvelu",
    ],
    questions: [
      {
        prompt:
          "Saat kirjaston nimissä muistutuksen myöhästyneestä lainasta. Mitä teet ensin?",
        choices: [
          {
            label:
              "Tarkistan lainan tilanteen kirjastossa tai kirjaston omilla verkkosivuilla.",
            feedback:
              "Oikein. Kirjaston lainatiedoista näet eräpäivän ja mahdollisen maksun.",
            correct: true,
          },
          {
            label:
              "Merkitsen viestin heti roskapostiksi, koska kaikki maksumuistutukset ovat huijauksia.",
            feedback:
              "Kirjasto voi lähettää muistutuksen myös oikeasta maksusta.",
            correct: false,
          },
        ],
      },
      {
        prompt:
          "Kirjasto vahvistaa, että kirja on myöhässä ja maksu on kaksi euroa. Miten toimit?",
        choices: [
          {
            label:
              "Maksan kirjastossa tai kirjaston neuvomassa maksupalvelussa.",
            feedback:
              "Oikein. Olet tarkistanut maksun kirjastosta ja voit maksaa sen kirjaston ohjeiden mukaan.",
            correct: true,
          },
          {
            label: "Jätän maksun hoitamatta, koska viesti epäilyttää edelleen.",
            feedback:
              "Jos jokin vielä mietityttää, pyydä kirjaston työntekijältä apua maksamiseen. Kirjasto on vahvistanut maksun oikeaksi.",
            correct: false,
          },
        ],
      },
    ],
  },
] as const;
