import {
  courseIntroductions,
  type TheoryContent,
} from "../Theory/theoryData.ts";

interface TopicDetails {
  id: string;
  coins: number;
  isComplete: boolean;
  title: string;
  description: string;
  path: string;
}

export type CourseTopic = TopicDetails &
  ({ kind: "theory"; content: TheoryContent } | { kind?: "activity" | "quiz" });

export interface TopicCourse {
  id: string;
  isComplete: boolean;
  title: string;
  path: string;
  topics: CourseTopic[];
}

type CourseCatalogEntry = TopicCourse & {
  introductionDescription: string;
  helpActivity: Pick<CourseTopic, "id" | "title" | "description"> & {
    slug: string;
  };
};

const courseCatalog: CourseCatalogEntry[] = [
  {
    id: "passwords",
    isComplete: false,
    title: "Salasanojen turvallisuus",
    path: "/kurssi/salasanat",
    introductionDescription:
      "Lue, millainen on hyvä salasana, ja tutki esimerkkisalasanoja.",
    helpActivity: {
      id: "help-sanna",
      slug: "auta-sannaa",
      title: "Auta Sannaa",
      description:
        "Sanna tarvitsee sinun apuasi salasanojen vaihtamisessa ja salasanojen hallintaohjelman kanssa.",
    },
    topics: [
      {
        id: "password-strength",
        coins: 10,
        isComplete: false,
        title: "Salasanojen muistaminen",
        description: "Opi keinoja salasanojen muistamiseen. ",
        path: "/kurssi/salasanat/salasanojen-muistaminen",
      },
    ],
  },
  {
    id: "phishing",
    isComplete: false,
    title: "Vaaralliset viestit",
    path: "/kurssi/tietojenkalastelu",
    introductionDescription:
      "Lue tietojenkalastelusta ja huijausviestien varoitusmerkeistä. Etsi huijauksen merkkejä esimerkkiviestistä.",
    helpActivity: {
      id: "help-kaarlo",
      slug: "auta-kaarloa",
      title: "Auta Kaarloa",
      description:
        "Arvioi Kaarlon saamia outoja sähköposteja ja selvitä, mikä johti näiden viestien saapumiseen.",
    },
    topics: [
      {
        id: "safe-responses",
        coins: 10,
        kind: "activity",
        isComplete: false,
        title: "Kuinka toimia epäilyttävän viestin kanssa?",
        description:
          "Lue, mitä tehdä, kun saat huijausviestin, ja miten toimia, jos huijaus on jo tapahtunut. Harjoittele viestien aitouden tarkistamista.",
        path: "/kurssi/tietojenkalastelu/turvallinen-toiminta",
      },
    ],
  },
  {
    id: "financial-fraud",
    isComplete: false,
    title: "Liian hyvää ollakseen totta",
    path: "/kurssi/sijoitus-ja-romanssihuijaukset",
    introductionDescription:
      "Tutustu kurssin aiheeseen ja siihen, mitä pääset harjoittelemaan.",
    helpActivity: {
      id: "help-raija",
      slug: "auta-raijaa",
      title: "Auta Raijaa",
      description:
        "Kuuntele Raijaa ja Simoa huijauksen kohteiksi joutumisen jälkeen, ja auta heitä hoitamaan tarvittavia asioita.",
    },
    topics: [
      {
        id: "investment-offers",
        coins: 10,
        kind: "activity",
        isComplete: false,
        title: "Sijoitushuijaukset",
        description: "Opi sijoitushuijauksista ja pohdi sijoitustarjousta.",
        path: "/kurssi/sijoitus-ja-romanssihuijaukset/sijoitushuijaukset",
      },
    ],
  },
];

// Introductions and quizzes count toward progress just like activities.
export const topicCourses: TopicCourse[] = courseCatalog.map(
  ({
    introductionDescription,
    helpActivity: { slug, ...helpActivity },
    ...course
  }) => ({
    ...course,
    topics: [
      {
        id: "introduction",
        coins: 10,
        kind: "theory",
        isComplete: false,
        title: "Johdanto",
        description: introductionDescription,
        path: `${course.path}/johdanto`,
        content: courseIntroductions[course.id],
      },
      ...course.topics,
      ...(course.id === "passwords" || course.id === "phishing"
        ? []
        : [
            {
              id: "theory",
              coins: 10,
              kind: "activity" as const,
              isComplete: false,
              title: "Romanssihuijaukset",
              description:
                "Lue romanssihuijauksista ja etsi varoitusmerkkejä viesteistä.",
              path: `${course.path}/romanssihuijaukset`,
            },
          ]),
      {
        ...helpActivity,
        coins: 20,
        kind: "activity",
        isComplete: false,
        path: `${course.path}/${slug}`,
      },
      {
        id: "quiz",
        coins: 30,
        kind: "quiz",
        isComplete: false,
        title: "Kurssin tietovisa",
        description:
          "Kokeile, mitä olet oppinut. Saat vastauksista palautetta ja voit yrittää uudelleen.",
        path: `${course.path}/tietovisa`,
      },
    ],
  }),
);

// Older bookmarks and saved progress used the course and topic IDs as URL segments.
export const legacyPaths = new Map<string, string>([
  ["/api/store", "/kauppa"],
  ["/course/passwords/theory", "/kurssi/salasanat/salasanojen-muistaminen"],
  ["/course/phishing/theory", "/kurssi/tietojenkalastelu/turvallinen-toiminta"],
  ["/course/phishing/suspicious-email", "/kurssi/tietojenkalastelu/johdanto"],
]);

for (const course of topicCourses) {
  const ids =
    course.id === "financial-fraud"
      ? [course.id, "romance-fraud"]
      : [course.id];
  for (const id of ids) {
    legacyPaths.set(`/course/${id}`, course.path);
    for (const topic of course.topics) {
      legacyPaths.set(`/course/${id}/${topic.id}`, topic.path);
    }
  }
}
