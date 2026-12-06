import { expandModule } from "./data/moduleExtensions.ts";
import { additionalSources } from "./data/learningResources.ts";
import type { ResourceGuide } from "./data/learningResources.ts";
import type { Situation, WorkedExample } from "./data/pragmatics.ts";
export type Source = {
  id: string;
  organisation: string;
  title: string;
  url: string;
  year: string;
  use: string;
};
export const sources: Source[] = [
  {
    id: "repair",
    organisation: "Patagonia Australia",
    title: "How do I know if my item can be repaired?",
    url: "https://help.patagonia.com.au/hc/en-au/articles/5867423861647-How-do-I-know-if-my-item-can-be-repaired",
    year: "2024",
    use: "Module 1 authentic customer information; repair as a situated value.",
  },
  {
    id: "poster",
    organisation: "The National Archives",
    title: "Second World War propaganda posters",
    url: "https://www.nationalarchives.gov.uk/explore-the-collection/explore-by-time-period/second-world-war/second-world-war-propaganda-posters/",
    year: "n.d.; original poster 1939–1945",
    use: "Module 2: Dig for Victory poster, catalogue INF 13/140.",
  },
  {
    id: "nasa",
    organisation: "NASA",
    title: "“Houston, We’ve Had a Problem”",
    url: "https://www.nasa.gov/history/houston-weve-had-a-problem/",
    year: "2020",
    use: "Module 3 authentic account and original Apollo 13 wording.",
  },
  {
    id: "ireland",
    organisation: "Government of Ireland",
    title: "Everything you need to know about St Patrick’s Day",
    url: "https://www.ireland.ie/en/st-patricks-day-2026/everything-you-need-to-know-about-st-patricks-day/",
    year: "2026",
    use: "Module 4: holiday and international greening campaign.",
  },
  {
    id: "yale",
    organisation: "Yale Summer Session",
    title: "Academic Resources",
    url: "https://summer.yale.edu/admitted-students/academic-resources",
    year: "n.d.",
    use: "Module 5 authentic university guidance on office hours.",
  },
  {
    id: "sleep",
    organisation: "Baena, D., Cantero, J. L., Fuentemilla, L., & Atienza, M.",
    title:
      "Weakly encoded memories due to acute sleep restriction can be rescued after one night of recovery sleep",
    url: "https://www.nature.com/articles/s41598-020-58496-4",
    year: "2020",
    use: "Module 6: Scientific Reports, 10, 1449. DOI: 10.1038/s41598-020-58496-4. Short discussion extract; language analysis, not health advice.",
  },
  {
    id: "flag",
    organisation: "President of the Republic of Kazakhstan",
    title: "About National Symbols of Kazakhstan",
    url: "https://www.akorda.kz/en/state_symbols/about_state_symbols",
    year: "n.d.",
    use: "Module 4: official description of sky-blue and gold on the national flag.",
  },
  {
    id: "flagmeaning",
    organisation: "President of the Republic of Kazakhstan",
    title: "Флаг Республики Казахстан",
    url: "https://www.akorda.kz/public/ru/state_symbols/kazakhstan_flag",
    year: "n.d.",
    use: "Official interpretation of sky-blue as clear sky, peace and well-being; translated and paraphrased.",
  },
  {
    id: "stitch",
    organisation: "Cambridge University Press & Assessment",
    title: "A stitch in time (saves nine)",
    url: "https://dictionary.cambridge.org/dictionary/english/stitch-in-time-saves-nine",
    year: "n.d.",
    use: "Module 1 proverb meaning; no claim about its first origin.",
  },
  {
    id: "mend",
    organisation: "Cambridge University Press & Assessment",
    title: "Mend",
    url: "https://dictionary.cambridge.org/dictionary/english/mend",
    year: "n.d.",
    use: "Module 1: physical repair and figurative relationships.",
  },
  {
    id: "peter",
    organisation: "Great Ormond Street Hospital",
    title: "Peter Pan at Great Ormond Street Hospital",
    url: "https://www.gosh.nhs.uk/about-us/our-history/peter-pan-at-great-ormond-street-hospital/",
    year: "2026",
    use: "Module 3: J. M. Barrie’s play (1904) and novel (1911).",
  },
  {
    id: "peterword",
    organisation: "Cambridge University Press & Assessment",
    title: "Peter Pan",
    url: "https://dictionary.cambridge.org/us/dictionary/english/peter-pan",
    year: "n.d.",
    use: "Module 3: figurative name for an adult who seems or behaves young.",
  },
  {
    id: "larry",
    organisation:
      "Australian National Dictionary Centre, Australian National University",
    title: "Meanings and origins of Australian words and idioms",
    url: "https://history.cass.anu.edu.au/centres/andc/meanings-origins/all",
    year: "n.d.",
    use: "Module 3: happy as Larry. Origin unknown; no confident identification of Larry.",
  },
  {
    id: "damon",
    organisation: "Collins Dictionary",
    title: "Damon and Pythias",
    url: "https://www.collinsdictionary.com/us/dictionary/english/damon-and-pythias",
    year: "n.d.",
    use: "Module 3: traditional names associated with devoted friendship; literary reference.",
  },
  {
    id: "gordon",
    organisation: "Cambridge University Press & Assessment",
    title: "Gordon Bennett",
    url: "https://dictionary.cambridge.org/us/dictionary/english/gordon-bennett",
    year: "n.d.",
    use: "Module 3: informal British exclamation. Historical derivation left unverified.",
  },
  {
    id: "rome",
    organisation: "Dictionary.com",
    title: "Rome wasn’t built in a day",
    url: "https://www.dictionary.com/browse/rome-wasnt-built-in-a-day",
    year: "n.d.",
    use: "Module 3: patience and time for important work; no detailed origin claim.",
  },
  {
    id: "bicycle",
    organisation: "United Nations",
    title: "World Bicycle Day",
    url: "https://www.un.org/en/observances/bicycle-day",
    year: "n.d.",
    use: "Module 3: 3 June; an awareness day, or quasi-heortonym in the course classification.",
  },
  {
    id: "red",
    organisation: "Cambridge University Press & Assessment",
    title: "Paint the town red",
    url: "https://dictionary.cambridge.org/us/dictionary/english/paint-the-town-red",
    year: "n.d.",
    use: "Module 4: informal celebration idiom; no unsupported origin story.",
  },
  {
    id: "phrasebank",
    organisation: "University of Manchester",
    title: "Academic Phrasebank: Being cautious",
    url: "https://www.phrasebank.manchester.ac.uk/using-cautious-language/",
    year: "n.d.",
    use: "Module 6: support for hedging and restricting claims; teaching phrases are newly written.",
  },
  {
    id: "corbett",
    organisation: "Corbett, J.",
    title: "An Intercultural Approach to English Language Teaching",
    url: "https://www.degruyterbrill.com/document/doi/10.21832/9781853596858/html",
    year: "2003",
    use: "Multilingual Matters. Publisher record verified; classroom principles also mediated through supplied lectures.",
  },
  {
    id: "cefr",
    organisation: "Council of Europe",
    title:
      "Common European Framework of Reference for Languages: Companion volume",
    url: "https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-companion-volume-and-its-language-versions",
    year: "2020",
    use: "Action-oriented learning, mediation and pluricultural competence.",
  },
  ...additionalSources,
];
export const sourceById = (id: string) => sources.find((s) => s.id === id)!;
export type Input = { title: string; text: string; examples?: WorkedExample[] };
export type Activity = {
  title: string;
  kind: string;
  minutes: number;
  grouping: string;
  approach: string;
  rationale: string;
  prompt: string;
  pre?: string;
  while?: string;
  post?: string;
  sample: string;
  criteria: string[];
  roles?: { role: string; brief: string }[];
  steps?: string[];
};
export type Quiz = {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};
export type Module = {
  id: number;
  title: string;
  short: string;
  topic: string;
  description: string;
  color: string;
  duration: number;
  objectives: string[];
  input: Input[];
  decode: Input[];
  comparison: Input[];
  sourceId: string;
  quote: string;
  adapted: string;
  significant: string;
  adaptation: string;
  preserved: string;
  activities: Activity[];
  quiz: Quiz[];
  assessment: string;
  assessmentSample: string;
  reflection: string;
  methods: string[];
  refs: string[];
  teacher: string[];
  situations: Situation[];
  resourceGuides: ResourceGuide[];
};
const coreModules: Omit<Module, "situations" | "resourceGuides">[] = [
  {
    id: 1,
    title: "Cultural Concepts and the Linguistic Worldview",
    short: "Concepts & worldviews",
    topic: "The meaning of repair",
    description:
      "Follow a stitch from a damaged jacket to the language of relationships.",
    color: "teal",
    duration: 60,
    objectives: [
      "Build a field of at least six units around REPAIR, with two explained connections.",
      "Interpret a repair idiom and a proverb using literal image, meaning and evaluation.",
      "Compare English repair language with Kazakh or Russian wording without generalising about speakers.",
    ],
    input: [
      {
        title: "A concept: REPAIR",
        text: "Repair means making something work again. In this module, it also becomes a way of thinking about care, responsibility and change. A repair notice can encourage people to value an old object rather than replace it. This is one organisation’s message, not a value shared equally by all English speakers.",
      },
      {
        title: "Words and linguoculturemes",
        text: "Mend: fix damage; patch: cover a hole; restore: bring back a previous condition; maintain: keep something working; disposable: intended to be thrown away. A phrase becomes a linguocultureme when its wording and cultural context work together: “mend fences” can carry a social meaning beyond physical fences.",
      },
      {
        title: "Idiom, proverb and metaphor",
        text: "“Mend fences” means improve a damaged relationship. “A stitch in time saves nine” recommends dealing with a small problem early. The image is sewing; the evaluation favours timely action. “Our friendship needs repair” is an original teaching example of RELATIONSHIPS AS REPAIRABLE OBJECTS. The metaphor guides attention towards care and effort, but does not prove that relationships work exactly like objects.",
      },
    ],
    decode: [
      {
        title: "Field analysis",
        text: "Place REPAIR at the centre. Group patch and stitch under materials; mend fences under relationships; maintenance under prevention; and waste under consequences. Draw links and explain them. A field is a reasoned selection, not a complete dictionary.",
      },
      {
        title: "Linguocultural analysis",
        text: "In the proverb, a stitch is a small physical action. Its figurative meaning extends to early problem-solving. The value is prevention. In Patagonia’s customer notice, “our goal” voices an institutional commitment; “but” acknowledges limits. The language promotes repair while managing customer expectations.",
      },
      {
        title: "The linguistic worldview",
        text: "English can use one repair image for both cloth and social relationships. This shows a conventional way of representing experience. It does not show that English speakers are naturally more caring or that other languages lack the idea.",
      },
    ],
    comparison: [
      {
        title: "English and Kazakh",
        text: "Compare repair with Kazakh “жөндеу” (to repair) and “қарым-қатынасты жақсарту” (to improve a relationship). These are translation prompts, not fixed proverb equivalents. Ask a proficient speaker which wording fits a particular relationship and record their explanation.",
      },
      {
        title: "English and Russian",
        text: "Russian “починить куртку” refers to fixing a jacket; “наладить отношения” refers to improving relations. A possible translation of “mend fences” changes the image. Choice depends on context, register and speaker. A translation difference is not evidence of a national personality.",
      },
    ],
    sourceId: "repair",
    quote:
      "Our goal is to repair everything we can, but each repair is different.",
    adapted:
      "We try to repair as much as possible. Each damaged item needs a separate check.",
    significant:
      "The repair service, the institutional voice “our”, and the contrast between an aim and practical limits.",
    adaptation:
      "“Our goal” becomes “we try”; the longer clause is split into two sentences. “Damaged item” makes the context explicit.",
    preserved:
      "The commitment to repair and the limits of a case-by-case service remain. Details about products and warranty are outside this short extract.",
    activities: [
      {
        title: "Read a promise carefully",
        kind: "Authentic text investigation",
        minutes: 12,
        grouping: "Individual, then pairs",
        approach: "Authentic text-based learning",
        rationale:
          "A real service message links vocabulary with institutional purpose.",
        pre: "Before reading: predict what a repair service might promise and what it might refuse.",
        while:
          "While reading: compare the extract and adaptation. Find the commitment and the word that limits it.",
        post: "After reading: write a two-sentence service promise for a campus repair desk. Keep one honest limit.",
        prompt:
          "Save your prediction, evidence from the extract, and your new service promise.",
        sample:
          "I expected a promise to fix every jacket. “Our goal” expresses an aim; “but” introduces limits. Our campus desk tries to fix small tears. We check each item before accepting it.",
        criteria: [
          "Identifies an aim rather than a guarantee",
          "Explains the limiting contrast",
          "Writes a realistic promise",
        ],
      },
      {
        title: "Build the repair field",
        kind: "Concept mapping",
        minutes: 15,
        grouping: "Pairs",
        approach: "Concept mapping and comparative analysis",
        rationale:
          "Learners organise cultural associations and justify relations instead of memorising a list.",
        prompt:
          "Explore the interactive field below. Add one English unit and a Kazakh or Russian expression. Explain two links and say whether each unit is literal, figurative or evaluative.",
        sample:
          "“Patch” is literal when sewing a jacket. “Mend fences” is figurative and values better relations. I connect “maintenance” with “prevention”. Russian “наладить отношения” expresses repair of relations with another wording.",
        criteria: [
          "At least two justified links",
          "Literal and figurative distinction",
          "Contextualised comparison",
        ],
      },
      {
        title: "Design a repair story",
        kind: "Mini project",
        minutes: 18,
        grouping: "Groups of three",
        approach: "PBL and reflective learning",
        rationale:
          "A small public-facing product gives the field a communicative purpose.",
        prompt:
          "Create a 60–80-word label for an imagined repaired backpack at a campus exhibition. Include its past, the repair, one figurative use of repair, and a question about the value of keeping old things. Explain who might disagree with your message.",
        sample:
          "This backpack carried books for four years. A student patched its torn pocket rather than buying another bag. Repair saved a useful object; sharing the work also helped mend fences after a group argument. What makes an old object worth keeping? Someone with a badly damaged bag may reasonably choose replacement.",
        criteria: [
          "Clear exhibition audience",
          "Connects object and language",
          "Acknowledges a different perspective",
        ],
      },
    ],
    quiz: [
      {
        question: "“A stitch in time saves nine” recommends…",
        options: [
          "Counting exactly nine stitches",
          "Dealing with a small problem early",
          "Repairing only clothes",
        ],
        answer: 1,
        explanation:
          "The sewing image extends to early action that prevents a bigger problem.",
      },
      {
        question: "Which claim is supported by the repair notice?",
        options: [
          "Every item will be repaired",
          "Every English speaker prefers repair",
          "The organisation aims to repair but recognises limits",
        ],
        answer: 2,
        explanation:
          "An institutional aim is not an unconditional guarantee or a claim about a whole culture.",
      },
      {
        question: "Which is a figurative repair expression?",
        options: [
          "Mend fences after an argument",
          "Patch the torn pocket",
          "Stitch the seam",
        ],
        answer: 0,
        explanation:
          "An argument establishes a relationship context, so fences stand for social relations.",
      },
    ],
    assessment:
      "In 60–80 words, decode “Our group needs to mend fences before the next project.” Explain the image, meaning, value and one context-sensitive translation.",
    assessmentSample:
      "The fences are not physical. The expression means improving relations after a disagreement. It presents social cooperation through the image of repair. Russian “наладить отношения” may fit, though the image changes. It would be useful after an argument, but it should not hide a need for a specific apology.",
    reflection:
      "Which object or relationship did you first associate with repair? How did that influence your field, and what evidence changed one association?",
    methods: [
      "Linguocultural field analysis",
      "Comparative analysis",
      "Contextual analysis",
    ],
    refs: ["repair", "stitch", "mend"],
    teacher: [
      "Warm-up 5 min: collect students’ associations without assigning them to a nationality.",
      "Input and source task 12 min: model the difference between an aim and a guarantee.",
      "Field work 15 min: pairs explore the map, add translations and explain connections.",
      "Exhibition project 18 min: groups create labels and invite alternative readings.",
      "Assessment and reflection 10 min: individual writing; peer review using the criteria.",
    ],
  },
  {
    id: 2,
    title: "Language and Cultural Meaning",
    short: "Language & cultural meaning",
    topic: "Digging beyond the dictionary",
    description:
      "Decode a wartime slogan and the cultural knowledge hidden in three words.",
    color: "ochre",
    duration: 60,
    objectives: [
      "Distinguish denotation, connotation, symbol, realia and logoepisteme in one message.",
      "Use archival context to explain the purpose of a wartime slogan.",
      "Produce a B1–B2 museum label that preserves essential background.",
    ],
    input: [
      {
        title: "Three words, more than one meaning",
        text: "“Dig for Victory” was a British Second World War campaign encouraging food growing. Dig denotes moving earth; victory denotes winning. In the campaign, growing vegetables was framed as a contribution to the war effort. The imperative addresses civilians as participants.",
      },
      {
        title: "A toolkit for decoding",
        text: "Realia: an allotment is a plot of land used for growing food, often rented separately from a home. Concept: collective contribution connects individual work to a shared goal. Connotation: “victory” adds urgency and approval. Symbol: a basket of vegetables in the archived poster links everyday food with national effort. These categories overlap; an object can be both realia and a symbol.",
      },
      {
        title: "A logoepisteme",
        text: "In this course’s terminology, “Dig for Victory” can function as a logoepisteme: a short verbal unit activating a historical campaign. Someone who knows only “dig” and “victory” may imagine soldiers digging trenches. Historical background corrects that reading. Recognition depends on education and experience; it is not automatic for everyone in Britain.",
      },
    ],
    decode: [
      {
        title: "Contextual and historical analysis",
        text: "Identify the speaker as a wartime public campaign, the audience as civilians and the purpose as encouraging food production. The National Archives places the poster within vulnerable overseas food-supply conditions. Read the words with that context rather than inventing a literal battle scene.",
      },
      {
        title: "Symbol and evaluation",
        text: "The basket gives “victory” a domestic visual setting. Food growing is evaluated positively as useful collective work. This is the campaign’s persuasive framing, not neutral proof that everybody supported or followed it.",
      },
      {
        title: "Adapt without erasing culture",
        text: "Replace a compact slogan with a fuller explanation, but retain the British wartime setting, food growing and shared effort. An adaptation that says only “gardening is fun” loses the cultural function.",
      },
    ],
    comparison: [
      {
        title: "Local food-growing experiences",
        text: "Ask a learner in Kazakhstan about a specific family or community garden. Who grows food, where, and why? Compare that documented explanation with the poster’s explicit wartime goal. Do not assume that a family garden has the same political purpose.",
      },
      {
        title: "Translation and background",
        text: "A possible explanatory Kazakh rendering is “Жеңіс үшін көкөніс өсір” (grow vegetables for victory); a possible Russian rendering is “Выращивай овощи ради победы”. These are new teaching translations, not historical campaign quotations. Check wording with proficient speakers and explain the context to a new audience.",
      },
    ],
    sourceId: "poster",
    quote: "Dig for victory",
    adapted:
      "During the Second World War, the British campaign asked people to grow vegetables to support the war effort.",
    significant:
      "The imperative “dig”, the positive goal “victory”, and the vegetable basket in poster INF 13/140.",
    adaptation:
      "The compressed imperative becomes a full explanatory sentence. Time, place and intended action are added from the archive description.",
    preserved:
      "Civilian food growing remains linked to the British war effort. The adaptation explains the slogan rather than claiming to reproduce the whole poster.",
    activities: [
      {
        title: "The three-word mystery",
        kind: "Cultural detective task",
        minutes: 12,
        grouping: "Individual, then pairs",
        approach: "Authentic text-based learning and CLIL",
        rationale:
          "Historical context gives students a reason to revise a literal interpretation.",
        pre: "Before reading: without context, give two possible meanings of “dig for victory”.",
        while:
          "While reading: use the extract, adaptation and archive description to select the interpretation supported by evidence.",
        post: "After reading: explain the slogan to a visitor who thinks it refers to digging trenches.",
        prompt:
          "Record both predictions, one piece of historical evidence, and your explanation to the visitor.",
        sample:
          "It might mean digging trenches or growing food. The archive identifies a basket of vegetables and a wartime food campaign. This poster asks civilians to grow vegetables as part of the war effort; it is not an instruction to soldiers.",
        criteria: [
          "Two initial interpretations",
          "Uses source context",
          "Explains rather than just translates",
        ],
      },
      {
        title: "Curate a tiny exhibition",
        kind: "Museum dialogue",
        minutes: 18,
        grouping: "Groups of three",
        approach: "Museum-Based Learning",
        rationale:
          "A material object makes implicit cultural meaning available for discussion.",
        prompt:
          "Open the archive source or use the described basket poster. Write a 60-word label with four headings: object, literal words, cultural message, missing information. Add one question visitors could debate. Describe an observation separately from an inference.",
        sample:
          "Object: a wartime poster with vegetables. Words: dig for victory. Message: growing food can support a collective effort. Missing: how different viewers responded. I observe a basket; I infer that it makes domestic work look important. Would this slogan persuade a person without land?",
        criteria: [
          "Observation separated from inference",
          "Explains symbolic role",
          "Includes a genuine question",
        ],
      },
      {
        title: "A slogan crosses cultures",
        kind: "Cultural problem-solving",
        minutes: 15,
        grouping: "Pairs",
        approach: "CLT and mediation",
        rationale:
          "Learners communicate context to an audience who does not share the reference.",
        prompt:
          "Create a two-line notice for a present-day campus garden in Kazakhstan. Then explain in 50 words why borrowing “Dig for Victory” might need contextualisation. Choose a local, non-military goal without claiming it is a traditional proverb.",
        sample:
          "Grow together. Share what we harvest. Our notice invites cooperation around a campus garden. “Dig for Victory” refers to a particular war campaign, so using it without explanation could hide that history. A new goal helps this audience understand our purpose.",
        criteria: [
          "Clear present-day audience",
          "Explains the historical difference",
          "Labels newly created wording",
        ],
      },
    ],
    quiz: [
      {
        question: "The literal action in “dig” is…",
        options: ["Moving earth", "Winning a conflict", "Sharing a memory"],
        answer: 0,
        explanation:
          "That is denotation; the campaign adds the food-growing and wartime context.",
      },
      {
        question: "Why can this slogan be a logoepisteme?",
        options: [
          "It contains difficult grammar",
          "It can activate knowledge of a historical campaign",
          "Every reader automatically understands it",
        ],
        answer: 1,
        explanation:
          "The unit carries a reference requiring background knowledge, not universal recognition.",
      },
      {
        question: "Which adaptation preserves the cultural purpose?",
        options: [
          "Gardening is a pleasant hobby",
          "People should dig more often",
          "The wartime campaign asked civilians to grow food to support the war effort",
        ],
        answer: 2,
        explanation:
          "It retains time, social participants and the persuasive purpose.",
      },
    ],
    assessment:
      "Write a museum label of 60–80 words distinguishing the slogan’s literal meaning, one cultural connotation and one essential piece of background knowledge.",
    assessmentSample:
      "“Dig” literally means move earth. In this British wartime campaign it asks civilians to grow food. “Victory” gives that ordinary activity a positive collective purpose. The vegetable basket supports the food-growing reading. A visitor needs the Second World War context to understand why gardening is connected with victory; the words alone are not enough.",
    reflection:
      "Which meaning did you first guess? What changed after you saw the historical context? What still cannot be known from the poster alone?",
    methods: [
      "Cultural decoding",
      "Contextual analysis",
      "Linguocultural analysis",
    ],
    refs: ["poster"],
    teacher: [
      "Warm-up and source investigation 12 min: withhold the context briefly, then reveal it.",
      "Input 5 min: distinguish the five decoding categories; accept justified overlap.",
      "Museum dialogue 18 min: groups use the source page or the provided object description.",
      "Mediation task 15 min: pairs write notices and explain their choices.",
      "Exit assessment 10 min: require one piece of source evidence and one limit of interpretation.",
    ],
  },
  {
    id: 3,
    title: "Proper Names as Carriers of Cultural Memory",
    short: "Names & cultural memory",
    topic: "When Houston means more",
    description:
      "Discover how places, characters and celebration names become cultural shorthand.",
    color: "blue",
    duration: 70,
    objectives: [
      "Classify geographical and celebration names with a stated reason.",
      "Decode an allusive name by separating reference, differential feature and contextual evaluation.",
      "Distinguish structural and cultural-origin classifications of onomastic phraseology.",
    ],
    input: [
      {
        title: "A place becomes an addressee",
        text: "Houston is an oikonym: the name of an inhabited place. During Apollo 13 in 1970, the crew addressed Mission Control as “Houston”. The city name stands for the people at a NASA control centre: metonymy. The familiar present-tense formula “Houston, we have a problem” differs from the historical wording. Use NASA’s account to check the quotation.",
      },
      {
        title: "Toponym classifications",
        text: "Oikonym: Houston (city); hydronym: the Amazon (river); oronym: Kilimanjaro (mountain); urbanonym: Broadway (street); choronym: Canada (country); drymonym: the Black Forest (forest); insulonym: Skye (island); speleonym: Mammoth Cave (cave). These classify referents, not figurative meanings. In “Rome wasn’t built in a day”, an oikonym becomes part of advice about patience. This proverb is not a precise account of the city’s construction.",
      },
      {
        title: "Precedent names and differential features",
        text: "An ordinary use names a character: “Peter Pan is in Barrie’s story.” An allusive use describes someone else: “Our coach is a Peter Pan.” The differential feature is staying youthful or not growing up. Tone can make the evaluation affectionate or critical. Barrie’s play appeared in 1904; the novel Peter and Wendy followed in 1911. A name’s source can be literature and folklore, mythology and religion, history and politics, or popular culture and cinema. Do not assume a listener knows it.",
      },
      {
        title: "Onomastic phraseology: two classifications",
        text: "Classify structure separately from origin. Idiom/proverb: “Rome wasn’t built in a day” (complete proverbial clause; geographical name). Stereotyped simile: “as happy as Larry” (as + adjective + as + name; informal, recorded early in Australia and New Zealand; identity of Larry uncertain). Irreversible binomial: “Damon and Pythias” (two coordinated names, traditional order; classical story of loyal friendship; literary rather than everyday). Formula: “Gordon Bennett!” (informal British exclamation of surprise; personal-name form; precise origin not established here). Origin categories include historical, biblical, mythological/classical, geographical and literary; a unit can overlap categories.",
      },
      {
        title: "Heortonyms and holiday language",
        text: "A heortonym names a celebration. In Lecture 12’s working distinction, St Patrick’s Day is a real heortonym with a religious feast background; World Bicycle Day, observed on 3 June, is a quasi-heortonym created for a social purpose. This is a course classification, not a universal rule for every naming tradition. “Happy St Patrick’s Day!” is a greeting formula; “on World Bicycle Day” is a transparent time phrase, not an idiom. A holiday expression does not need a figurative meaning.",
      },
    ],
    decode: [
      {
        title: "Cultural decoding in six moves",
        text: "Identify Houston; classify it as an oikonym; locate the original reference; add the Apollo 13 context; identify Mission Control as its contextual referent; explain the speaker’s action of reporting a problem. Compare original wording with a later familiar formula without treating them as identical quotations.",
      },
      {
        title: "Name, feature, evaluation",
        text: "For Peter Pan, the original reference is a fictional boy; the differential feature is not growing up. In the original teaching sentence “He is a Peter Pan who keeps every team outing playful”, the evaluation may be warm. “He leaves every responsibility to others” can make it critical. A literary reference explains a comparison; it does not diagnose a person.",
      },
      {
        title: "Etymological caution",
        text: "A memorable story is not proof. ANU marks the origin of “happy as Larry” as unknown. We teach its established meaning while leaving the identity unresolved. Do not invent a heroic Larry to make an attractive explanation.",
      },
    ],
    comparison: [
      {
        title: "A name is not shared knowledge",
        text: "Ask a partner which place or character name they would recognise in Kazakhstan. Explain the reference in English before comparing its function with Houston or Peter Pan. Record the individual response, not “Kazakh people know…” or “Russian people think…”.",
      },
      {
        title: "Translate the function",
        text: "Russian “вечный ребёнок” (an eternal child) can explain part of a Peter Pan comparison, but loses the name and may change the tone. A Kazakh explanation such as “есейгісі келмейтін адам” (someone who does not want to grow up) also makes an interpretation explicit. Ask whether youthfulness or avoidance of responsibility is meant.",
      },
    ],
    sourceId: "nasa",
    quote: "Okay, Houston, we’ve had a problem here.",
    adapted:
      "The Apollo 13 crew reported a problem to Mission Control. “Houston” addressed the control team in that city.",
    significant:
      "The oikonym used metonymically, a historical space mission, and the difference between original and familiar later wording.",
    adaptation:
      "The quoted first-person report becomes third-person explanation. “Mission Control” and the function of the place name are made explicit.",
    preserved:
      "The addressee, historical setting and problem-reporting function remain. The adaptation is not an astronaut quotation.",
    activities: [
      {
        title: "Check the famous line",
        kind: "Source detective",
        minutes: 12,
        grouping: "Pairs",
        approach: "Authentic text-based learning and CLIL",
        rationale:
          "Source checking prevents a familiar cultural reference from becoming a false quotation.",
        pre: "Before reading: what does “Houston” refer to in a space mission? Predict the original verb tense.",
        while:
          "While reading: compare the NASA extract with “Houston, we have a problem”. Identify tense and referent differences.",
        post: "After reading: explain to a classmate why a familiar formula should not replace an authentic quotation.",
        prompt:
          "Record your prediction, two observations and a short correction for an exhibition label.",
        sample:
          "I expected present tense. NASA reports “we’ve had”, not “we have”. Houston addresses Mission Control, not all city residents. A label should distinguish the historical quotation from the later familiar formula.",
        criteria: [
          "Notices the tense difference",
          "Explains metonymy",
          "Separates quotation from later formula",
        ],
      },
      {
        title: "Decode a name in context",
        kind: "Interactive cultural decoding",
        minutes: 18,
        grouping: "Individual, then pairs",
        approach: "Case-Based Learning",
        rationale:
          "Context makes the same precedent name carry different evaluations.",
        prompt:
          "Use the decoding cards below. Then analyse “Our club’s Peter Pan has energy for every game, but avoids planning.” Give the source category, differential feature, two possible evaluations and a clarification question.",
        sample:
          "The name comes from literature. The feature is not growing up. The speaker admires energy but may criticise avoiding responsibility. “Do you mean that he keeps the mood playful, or that he needs to take on more work?” would check the intended evaluation.",
        criteria: [
          "Correct source and feature",
          "Two supported readings",
          "Clarification instead of personal judgement",
        ],
      },
      {
        title: "A names cabinet",
        kind: "Mini museum project",
        minutes: 25,
        grouping: "Groups of three",
        approach: "Museum-Based Learning and PBL",
        rationale:
          "Curating requires learners to distinguish objects, structures and supported cultural meanings.",
        prompt:
          "Write three catalogue labels: Houston, “as happy as Larry”, and World Bicycle Day. For each give name type, current function, source, and a limit on what you know. For Larry add the structural category; for the day add the course heortonym category.",
        sample:
          "Houston: oikonym; stands for Mission Control in the extract; NASA; not every use of Houston is figurative. Happy as Larry: stereotyped simile meaning very happy; ANU; Larry’s identity is unknown. World Bicycle Day: quasi-heortonym in the course model; a UN awareness day on 3 June; not a religious feast.",
        criteria: [
          "Three distinct classifications",
          "Sources attached to claims",
          "Uncertainty clearly marked",
        ],
      },
    ],
    quiz: [
      {
        question: "Houston stands for Mission Control in the extract through…",
        options: ["A spelling mistake", "Metonymy", "A simile"],
        answer: 1,
        explanation:
          "A city name stands for the institution and people located there.",
      },
      {
        question: "What can we confidently say about “as happy as Larry”?",
        options: [
          "Larry was certainly a boxer",
          "It is a religious holiday",
          "It is a conventional simile; the origin is uncertain",
        ],
        answer: 2,
        explanation:
          "ANU records the meaning and explicitly treats the origin as unknown.",
      },
      {
        question: "In the course model, World Bicycle Day is…",
        options: ["A quasi-heortonym", "A hydronym", "An onomastic idiom"],
        answer: 0,
        explanation:
          "It is a socially established awareness-day name; its transparent wording is not an idiom.",
      },
    ],
    assessment:
      "Decode “Our project is slow, but Rome wasn’t built in a day.” Identify the name type, literal image, figurative advice, evaluation and one appropriate response.",
    assessmentSample:
      "Rome is an oikonym. The literal image is a city that takes time to build. The proverb advises patience with substantial work. Here it reassures the group, but it could also sound like an excuse. “I agree that quality takes time; which part can we finish this week?” accepts the reassurance and checks the plan.",
    reflection:
      "Which name did you recognise without explanation? Which did you need to research? How would you help a listener who does not share your references?",
    methods: [
      "Cultural decoding",
      "Contextual analysis",
      "Etymological analysis",
      "Comparative analysis",
    ],
    refs: [
      "nasa",
      "peter",
      "peterword",
      "larry",
      "damon",
      "gordon",
      "rome",
      "bicycle",
    ],
    teacher: [
      "Prediction and source check 12 min: distinguish historical wording from a familiar formula.",
      "Input 5 min: demonstrate that name type, structural type and origin answer different questions.",
      "Decoding case 18 min: pairs compare supported positive and negative interpretations.",
      "Names cabinet 25 min: groups use the linked sources and explicitly label uncertainty.",
      "Exit assessment 10 min: individual contextual analysis; avoid testing obscure historical trivia.",
    ],
  },
  {
    id: 4,
    title: "Holidays and Cultural Codes",
    short: "Holidays & cultural codes",
    topic: "Read the colour, read the context",
    description:
      "Explore green celebrations, a sky-blue flag, and the limits of a colour code.",
    color: "green",
    duration: 60,
    objectives: [
      "Explain a colour association using a documented event and audience.",
      "Separate a literal colour from an idiom’s figurative meaning.",
      "Compare two situated colour uses while naming an alternative interpretation.",
    ],
    input: [
      {
        title: "Green in a particular celebration",
        text: "St Patrick’s Day has a religious feast background and is also a public celebration of Irish connections. The Government of Ireland describes a global greening campaign beginning in 2010. A green-lit landmark can communicate participation in that campaign. Green does not always mean Ireland: an environmental campaign can use the same colour for a different purpose.",
      },
      {
        title: "A colour word is not one cultural rule",
        text: "Denotation identifies a visible colour. Connotation connects that colour with an event, institution, value or emotion in a specific setting. A green scarf at a St Patrick’s Day event may signal participation; a green scarf in a laboratory may simply be a clothing choice. Ask who chose it, for whom, where and when.",
      },
      {
        title: "An idiom changes the task",
        text: "“Paint the town red” is an informal idiom about going out to celebrate, often with drinking and dancing. It does not mean repainting buildings. Our original teaching sentence is “After exams, they wanted to paint the town red.” Its meaning does not show that red has one universal value. The expression’s precise historical origin is not established here.",
      },
      {
        title: "History without a simple origin story",
        text: "A named campaign provides evidence for one contemporary association: green illumination during St Patrick’s Day. This does not establish the first-ever use of green in Irish identity. Likewise, knowing today’s idiom does not prove a story about when it began. Separate a documented event from a speculative origin.",
      },
    ],
    decode: [
      {
        title: "Contextual colour decoding",
        text: "Start with what you see: a building lit in green. Add the date and organiser before interpreting. At a documented St Patrick’s Day event, the likely function is public participation and visibility. Without those clues, the colour alone leaves the interpretation open.",
      },
      {
        title: "Two different linguistic mechanisms",
        text: "In “the bridge is green tonight”, the adjective can be literal while the lighting is symbolic. In “paint the town red”, the whole fixed phrase has a conventional figurative meaning. Do not decode the idiom by assigning separate universal meanings to paint, town and red.",
      },
      {
        title: "Cultural values and audiences",
        text: "Celebratory colour can invite belonging and recognition. Yet a viewer may not recognise the event or may choose not to celebrate it. An institution’s message and an individual viewer’s response are different kinds of evidence.",
      },
    ],
    comparison: [
      {
        title: "Irish celebration and Kazakhstan’s flag",
        text: "Compare event-based green lighting with the sky-blue and gold of Kazakhstan’s national flag. Akorda describes the flag’s colours and officially associates sky-blue with clear sky, peace and well-being. This is an institutional interpretation of a national symbol, not a claim about every blue object or every citizen’s feelings.",
      },
      {
        title: "Ask for a situated comparison",
        text: "Choose a particular campus celebration in Kazakhstan and ask what its designer intended a colour to do. Record their answer as one perspective. Do not invent a single “Nauryz colour code”, and do not assume an English idiom has a word-for-word colour equivalent in Kazakh or Russian.",
      },
    ],
    sourceId: "ireland",
    quote:
      "St Patrick’s Day is celebrated each year on the 17th of March to commemorate St Patrick, the patron saint of Ireland.",
    adapted:
      "St Patrick’s Day takes place on 17 March. It honours St Patrick, Ireland’s patron saint.",
    significant:
      "A heortonym, a calendar date, “commemorate”, and the religious role “patron saint”. The same source separately describes global green illumination.",
    adaptation:
      "One longer sentence becomes two shorter sentences. “Commemorate” becomes “honours”; the date is simplified.",
    preserved:
      "The named saint, religious background and date remain. The colour discussion uses the source’s campaign context, not an invented meaning inside this quotation.",
    activities: [
      {
        title: "Before you assign a meaning",
        kind: "Authentic text investigation",
        minutes: 12,
        grouping: "Individual, then pairs",
        approach: "Authentic text-based learning",
        rationale:
          "Students use textual evidence before connecting colour to a cultural event.",
        pre: "Before reading: list two possible reasons for a building to be lit green.",
        while:
          "While reading: identify the date and religious reference; use the source link or input to identify the greening campaign.",
        post: "After reading: write a caption that identifies this particular event without claiming green always has that meaning.",
        prompt: "Save your predictions, two contextual clues and a caption.",
        sample:
          "Green lighting could mark an environmental event or St Patrick’s Day. The date is 17 March; the source names St Patrick and describes a greening campaign. Caption: “Green lighting marks this landmark’s participation in a St Patrick’s Day celebration.”",
        criteria: [
          "Alternative initial meaning",
          "Uses date and organiser/context",
          "Avoids a universal colour claim",
        ],
      },
      {
        title: "A curator chooses a caption",
        kind: "Colour case study",
        minutes: 15,
        grouping: "Pairs",
        approach: "Case-Based Learning and cultural problem-solving",
        rationale:
          "Competing interpretations require evidence beyond recognition of a colour.",
        prompt:
          "Use the colour-context selector below. Compare a green landmark on 17 March with green text on a recycling sign. Explain what information supports each interpretation and rewrite the label “Green means Irish”.",
        sample:
          "The landmark’s date and festival organiser support an Irish celebration reading. A recycling symbol and disposal instructions support an environmental reading. Revised label: “In this St Patrick’s Day campaign, green lighting marks participation; other uses of green can communicate different purposes.”",
        criteria: [
          "Two contexts distinguished",
          "Evidence beyond colour",
          "Qualified rewritten label",
        ],
      },
      {
        title: "Two colours, two audiences",
        kind: "Design and mediation project",
        minutes: 18,
        grouping: "Groups of three",
        approach: "CLIL and PBL",
        rationale:
          "Design decisions connect public symbols with language, audience and evidence.",
        prompt:
          "Plan a campus display pairing a St Patrick’s Day event caption with a Kazakhstan flag caption. Write both captions, cite the relevant sources and add a 40-word note explaining why the colours cannot simply be translated into universal values. Include a plain-language description for a visitor who cannot see the colours.",
        sample:
          "Caption A: “Green illumination marks this St Patrick’s Day event.” Caption B: “Kazakhstan’s flag uses a sky-blue background and gold images; the official account links sky-blue with peace and clear sky.” The display describes an event beside a national symbol. Their messages depend on the institutions and contexts, not an identical colour dictionary.",
        criteria: [
          "Two sourced captions",
          "Acknowledges different symbolic settings",
          "Includes a non-colour-only description",
        ],
      },
    ],
    quiz: [
      {
        question: "A green building without a date or organiser tells us…",
        options: [
          "It certainly celebrates Ireland",
          "It certainly advertises recycling",
          "More context is needed",
        ],
        answer: 2,
        explanation: "Colour alone does not determine which code is active.",
      },
      {
        question: "“Paint the town red” in the exam celebration example means…",
        options: [
          "Celebrate on a night out",
          "Use red paint on campus",
          "Hold an official national ceremony",
        ],
        answer: 0,
        explanation:
          "The whole informal idiom has a celebratory meaning, often associated with drinking and dancing.",
      },
      {
        question: "Which is an evidence-based comparison?",
        options: [
          "All Kazakh people read blue identically",
          "Akorda gives an official interpretation of the flag; individuals may respond differently",
          "A blue coat always represents the flag",
        ],
        answer: 1,
        explanation:
          "Official symbolic interpretation can be cited without assigning a belief to every individual.",
      },
    ],
    assessment:
      "In 60–80 words, compare a green-lit St Patrick’s Day landmark with “paint the town red”. Explain what is literal, what is symbolic or figurative, and what evidence you need.",
    assessmentSample:
      "A landmark can literally be lit green. A date and organiser can connect that lighting with St Patrick’s Day. “Paint the town red” is a fixed figurative expression about celebrating, not a building’s colour. I need event information for the first case and knowledge of the idiom for the second. Neither proves that a colour has one meaning everywhere.",
    reflection:
      "When have you interpreted a colour too quickly? What two contextual questions will you ask next time?",
    methods: [
      "Contextual analysis",
      "Linguocultural analysis",
      "Comparative analysis",
    ],
    refs: ["ireland", "flag", "flagmeaning", "red"],
    teacher: [
      "Warm-up and reading 12 min: elicit competing readings before showing the event context.",
      "Input 5 min: distinguish literal adjective, symbolic visual and fixed idiom.",
      "Colour case study 15 min: pairs justify interpretations using date, organiser and purpose.",
      "Display design 18 min: groups write captions with accessible visual descriptions.",
      "Exit assessment 10 min: evaluate evidence and contextual qualification, not memorised colour meanings.",
    ],
  },
  {
    id: 5,
    title: "Culture in Spoken Interaction",
    short: "Culture in conversation",
    topic: "A conversation worth clarifying",
    description:
      "Navigate office hours, indirect requests and small misunderstandings on campus.",
    color: "rose",
    duration: 65,
    objectives: [
      "Distinguish conventional meaning from a possible speaker intention in a campus dialogue.",
      "Choose and justify a clarification strategy in an ambiguous interaction.",
      "Negotiate address, time and space in a role-play without assuming national rules.",
    ],
    input: [
      {
        title: "Semantics and pragmatics",
        text: "Semantics concerns conventional meaning; pragmatics asks what a person is doing with words in a particular situation. Original teaching dialogue: Mira: “The upload page still won’t open.” Alex, at the IT desk: “I can check it with you.” The first sentence reports a problem and may also invite help. The desk setting supports that inference; it does not make the intention certain.",
      },
      {
        title: "Speech acts and implicature",
        text: "An utterance can request, offer, refuse or apologise. Original dialogue: Dani: “Can we rehearse at six?” Sam: “My lab finishes at six-thirty.” Sam states a schedule. Dani may infer that six is too early, but Sam has not refused all rehearsal times. A good reply checks the inference: “Would seven work, then?” Implicatures can be revised when more context appears.",
      },
      {
        title: "Politeness and directness",
        text: "Clear requests can be considerate: “Please wait outside while this private meeting finishes.” Indirectness can be considerate too: “Would another time be easier?” Choose using urgency, relationship, institutional expectations and listener needs. More indirect words do not automatically mean more politeness. Pragmatic failure occurs when intention and interpretation do not align.",
      },
      {
        title: "Address, small talk, time and space",
        text: "At a first meeting, use the name or title supplied by the person and ask if unsure: “How would you like me to address you?” Small talk can begin with the shared campus event rather than private questions. Confirm whether “at six” means arrival or a ready-to-start rehearsal. If a person steps back, give space and check comfort; do not decide their nationality explains it. A pause, smile or gesture has no reliable meaning without its surrounding interaction.",
      },
      {
        title: "Original case: an unfamiliar institution",
        text: "Mira avoids office hours because she thinks they are staff working hours with no visitors. The Yale notice explicitly invites students to meet professors. The misunderstanding involves background knowledge about an institution, not poor character. Another university may use appointments differently, so check the specific course instructions.",
      },
    ],
    decode: [
      {
        title: "Pragmatic analysis",
        text: "Separate words, setting, relationship, possible intention and response. In the IT dialogue, “still” suggests an ongoing difficulty. The help-desk setting makes a request-for-assistance reading plausible. Offer help, but allow correction: “Would you like me to check it with you?”",
      },
      {
        title: "A critical incident with alternatives",
        text: "After Sam gives the lab finishing time, Dani says “Fine” and leaves. It may show agreement, frustration or simply a short acknowledgement. Before judging the person, check the tone, the next action and whether a new rehearsal time was agreed.",
      },
      {
        title: "Preventing pragmatic failure",
        text: "Paraphrase the apparent intention, check a specific detail, and offer an achievable next step. “Do you mean six is too early? Could we meet at seven in the practice room?” Both participants share responsibility for making plans clear.",
      },
    ],
    comparison: [
      {
        title: "Campus practices in Kazakhstan and at Yale",
        text: "Yale’s page is evidence about one university programme, not every US classroom. Compare it with the office-hour or consultation instructions on your own course. Ask when visits happen, whether booking is needed and how staff prefer to be addressed. Report differences between those two settings.",
      },
      {
        title: "Language choice and respect",
        text: "A title, a first name or a formal pronoun can mark social relations differently in Kazakh, Russian and English. Ask participants how they wish to be addressed in this meeting. Age, role, familiarity and personal preference can matter together; avoid reducing the choice to nationality.",
      },
    ],
    sourceId: "yale",
    quote: "Faculty are actively inviting you to chat beyond the classroom!",
    adapted:
      "Your teachers invite you to talk with them outside class during office hours.",
    significant:
      "“Faculty” as university staff, an explicit invitation, and the institutional practice of office hours.",
    adaptation:
      "“Faculty” becomes “your teachers”; the idiomatic “chat beyond the classroom” is restated directly. The office-hours context is added from the same section.",
    preserved:
      "The welcoming invitation and access to teachers outside class remain. The extract does not establish that all sessions are unbooked.",
    activities: [
      {
        title: "An invitation hidden in a timetable",
        kind: "Three-stage reading",
        minutes: 12,
        grouping: "Individual, then pairs",
        approach: "Authentic text-based learning",
        rationale:
          "A public notice supplies institutional context for a communicative choice.",
        pre: "Before reading: what would “office hours” mean to someone new to this university?",
        while:
          "While reading: identify the invitation and who is invited. Check whether this extract states a booking rule.",
        post: "After reading: draft a spoken question to check how to attend a particular teacher’s session.",
        prompt:
          "Record your first interpretation, the source evidence, and your question.",
        sample:
          "I first thought office hours meant staff work without visitors. The notice invites students to chat. It does not say every session allows drop-ins. “I’d like to discuss my project. Do I need to book a time for your office hours?”",
        criteria: [
          "Recognises institutional meaning",
          "Does not invent booking rules",
          "Asks a usable clarification",
        ],
      },
      {
        title: "The rehearsal decision",
        kind: "Branching communication scenario",
        minutes: 18,
        grouping: "Pairs",
        approach: "CLT and role-play",
        rationale:
          "A decision and follow-up turn show how clarification changes an interaction.",
        prompt:
          "Try the decision-based dialogue below. Then write and perform four turns: invitation, indirect scheduling difficulty, clarification and agreed time. Swap roles and change one contextual factor, such as urgency.",
        sample:
          "Dani: Can we rehearse at six? Sam: My lab finishes at six-thirty. Dani: Would seven in the practice room work? Sam: Yes, I’ll be ready there at seven. With urgency, Dani could explain the deadline directly and ask for a shorter rehearsal.",
        criteria: [
          "Does not treat a hint as certain",
          "Uses a clarification",
          "Reaches an explicit agreement",
        ],
      },
      {
        title: "Observe without mind-reading",
        kind: "Ethnographic mini inquiry",
        minutes: 20,
        grouping: "Pairs, then group discussion",
        approach: "Ethnographic Approach and reflective learning",
        rationale:
          "Learners separate observation from interpretation and test an explanation with a participant.",
        prompt:
          "With consent, observe a short planning exchange, or stage one with a partner. Record a form of address, a pause or gesture, and a time expression. Separate what happened from two possible explanations. Ask one neutral follow-up question. Do not record names or private information.",
        sample:
          "Staged exchange: one speaker paused after “tomorrow morning”. Observation: a three-second pause. Interpretation A: checking a schedule. Interpretation B: uncertainty about the time. Follow-up: “What were you considering during that pause?” The speaker said they were checking when the room opened.",
        criteria: [
          "Observation and inference separated",
          "At least two explanations",
          "Neutral consent-based follow-up",
        ],
      },
    ],
    quiz: [
      {
        question:
          "“My lab finishes at six-thirty” after a six o’clock invitation most plausibly suggests…",
        options: [
          "A permanent refusal to rehearse",
          "A difficulty with the proposed time, worth checking",
          "An insult",
        ],
        answer: 1,
        explanation:
          "The schedule creates a likely conflict, but a new time remains possible.",
      },
      {
        question: "The safest response to an unfamiliar form of address is…",
        options: [
          "Use a national stereotype",
          "Avoid speaking",
          "Ask the person’s preference",
        ],
        answer: 2,
        explanation:
          "A preference check uses local evidence and respects individual choice.",
      },
      {
        question: "Which statement is an observation?",
        options: [
          "Sam paused for three seconds",
          "Sam was angry because of their culture",
          "Sam wanted to be rude",
        ],
        answer: 0,
        explanation:
          "The pause can be observed. Anger and intention require further evidence.",
      },
    ],
    assessment:
      "Write a 60–80-word repair strategy for two partners who agreed “tomorrow morning” but arrived at different times. Include an alternative explanation and two actual clarification lines.",
    assessmentSample:
      "They may have interpreted “morning” differently or one may have misremembered a later message. I would check the plan before blaming either person. “What time did you understand us to mean?” can reveal the mismatch. “Can we confirm 9:30, ready to start in room 204?” gives a precise shared next step. The incident alone does not prove a national difference.",
    reflection:
      "Which intention did you initially assume in the dialogue? What other interpretation was possible, and what question could test it?",
    methods: [
      "Pragmatic analysis",
      "Contextual analysis",
      "Comparative analysis",
    ],
    refs: ["yale"],
    teacher: [
      "Pre/while/post reading 12 min: relate institutional vocabulary to a real invitation.",
      "Input 5 min: distinguish inferred intention from guaranteed meaning.",
      "Scenario and role-play 18 min: pairs perform, swap roles and vary urgency.",
      "Ethnographic inquiry 20 min: use staged exchanges if consent or time is unavailable.",
      "Assessment 10 min: individual repair strategies; assess clarity, evidence and alternatives.",
    ],
  },
  {
    id: 6,
    title: "Culture in Written Genres and Academic Discourse",
    short: "Genres & academic voice",
    topic: "From a bold claim to a careful argument",
    description:
      "Change the audience, reshape a text, and make room for academic caution.",
    color: "plum",
    duration: 65,
    objectives: [
      "Identify purpose, audience and conventions of a research discussion and a group message.",
      "Rewrite a categorical claim using a hedge and a justified restriction of scope.",
      "Produce constructive academic disagreement and explain the genre shift.",
    ],
    input: [
      {
        title: "Genre and discourse community",
        text: "A genre is a recognisable way of communicating for a purpose. A research discussion interprets findings for an academic community; a group chat coordinates actions among friends or classmates. A discourse community shares goals and expectations, but its conventions can be contested and changed. Academic English includes many disciplinary practices, not one national personality.",
      },
      {
        title: "An original genre contrast",
        text: "Illustrative group message: “Our repair workshop was amazing. Everyone loved it. Let’s do it again!” Original report version: “In feedback from 12 participants at this workshop, nine responses were positive. This small sample suggests the format may be worth testing again.” These are invented teaching examples, not collected findings. The report specifies evidence, scope and an appropriately limited interpretation.",
      },
      {
        title: "Hedging and scope",
        text: "A hedge such as may, might, appears to or suggests calibrates certainty. A scope restriction identifies where a claim applies: “among these participants”, “in this workshop” or “under these conditions”. Adding “may” to an unsupported universal claim is insufficient. Name the evidence and avoid expanding beyond it. The sleep-research extract below illustrates cautious interpretation, not a general study-skills recommendation.",
      },
      {
        title: "Authorial identity and argumentation",
        text: "A writer can take responsibility: “I argue that the label needs more context” or “We interpret these responses as…” The choice depends on the assignment and discipline. A useful argument links a claim to evidence and explains the link. Academic caution should express the strength of that link, rather than erase the writer’s position.",
      },
      {
        title: "Academic politeness and criticism",
        text: "Original teaching feedback: “The display makes the date clear. However, the caption may overgeneralise from one event. Adding the organiser’s name would limit the claim.” This recognises a strength, identifies a precise issue and proposes a revision. It is more useful than “Your analysis is wrong”. Politeness concerns the relationship and purpose; criticism still needs to be clear.",
      },
    ],
    decode: [
      {
        title: "Discourse analysis",
        text: "Identify the sleep extract as a research discussion. “These results” points back to evidence; “suggest” marks interpretation; “might” limits certainty; “moderator” belongs to a specialist register. Researchers make a cautious claim about the strength of earlier learning, not a universal promise that one night solves every memory problem.",
      },
      {
        title: "Genre shift in practice",
        text: "When moving from a chat to a report, replace enthusiasm-only evaluation with a specific claim and evidence. Change organisation as well as vocabulary: context, observation, interpretation and limitation. When moving to a student notice, preserve the limitation but explain specialist words.",
      },
      {
        title: "Testing a hedge",
        text: "Ask what evidence the writer has, what population or setting is covered, and which uncertainty remains. An effective hedge should match that evidence. A writer cannot make an inaccurate claim academically sound by adding several cautious words.",
      },
    ],
    comparison: [
      {
        title: "Compare instructions rather than nationalities",
        text: "Compare a real English-medium assignment guide with a Kazakh- or Russian-medium guide from your programme. Do they allow first person? What evidence is expected? Are claims organised similarly? Record the actual instructions before describing a difference; one pair of documents cannot represent entire academic cultures.",
      },
      {
        title: "A translation can preserve stance",
        text: "English “may indicate”, Kazakh “көрсетуі мүмкін”, and Russian “может указывать” can express possibility in suitable contexts. Their naturalness depends on the surrounding sentence and discipline. Preserve the degree of certainty and the scope, not just a word-for-word structure.",
      },
    ],
    sourceId: "sleep",
    quote:
      "these results suggest that the strength of prior encoding might be an important moderator of memory consolidation during sleep.",
    adapted:
      "These findings suggest that how strongly a memory was first learned might affect how it becomes more stable during sleep.",
    significant:
      "The academic stance markers “suggest” and “might”, evidence reference “these results”, and specialist terminology about memory.",
    adaptation:
      "Technical nouns “prior encoding”, “moderator” and “consolidation” become explanatory clauses. The focus remains on the cautious interpretation of this study.",
    preserved:
      "Both uncertainty markers and the relation between earlier learning and later memory stabilisation remain. This is not a claim about every learner. The excerpt starts mid-sentence; initial lowercase is retained.",
    activities: [
      {
        title: "Find the writer’s caution",
        kind: "Three-stage reading",
        minutes: 12,
        grouping: "Individual, then pairs",
        approach: "Authentic text-based learning",
        rationale:
          "Real research language shows how writers relate interpretation to evidence.",
        pre: "Before reading: predict how a research writer signals that an interpretation is possible rather than certain.",
        while:
          "While reading: find two caution markers and the expression pointing to evidence. Compare how they survive adaptation.",
        post: "After reading: explain why removing the caution markers would change the argument.",
        prompt:
          "Save your prediction, the three expressions, and a revised explanation for a classmate.",
        sample:
          "I expected “may”. The extract uses “suggest” and “might”; “these results” points to evidence. The adaptation keeps the two caution markers. Removing them would turn a possible relationship in this study into a stronger assertion than the wording supports.",
        criteria: [
          "Identifies both markers",
          "Recognises evidence reference",
          "Explains the effect on certainty",
        ],
      },
      {
        title: "A message becomes a report",
        kind: "Genre transformation",
        minutes: 20,
        grouping: "Pairs",
        approach: "CLT and discourse analysis",
        rationale:
          "A new audience requires changes in organisation, evidence, register and stance.",
        prompt:
          "Rewrite the workshop chat from the input into a 60–80-word report paragraph for a tutor, using only the illustrative data given. Include one scope restriction, one hedge and one limitation. Then write a 20-word student notice and explain what changed.",
        sample:
          "Among 12 participants at this workshop, nine gave positive feedback. These responses suggest that the format may be useful for this group. However, the sample is small and participation was limited to one event, so the results do not establish a preference across the university. Notice: “Most respondents liked our workshop. We will test it with another group before planning a wider programme.”",
        criteria: [
          "Preserves 12 and nine as illustrative data",
          "Uses scope and justified caution",
          "Changes purpose and organisation",
        ],
      },
      {
        title: "Disagree and improve",
        kind: "Peer-review studio",
        minutes: 18,
        grouping: "Groups of three",
        approach: "Case-Based Learning and reflective learning",
        rationale:
          "Constructive criticism makes audience awareness and academic politeness observable.",
        prompt:
          "A draft says “All students learn culture best through museum visits.” You have no comparative data. Write a 50–70-word peer-review comment: acknowledge a potential strength, name the unsupported claim, suggest an evidence-based revision, and ask a useful question. Use the claim builder below to try a narrower formulation.",
        sample:
          "The focus on cultural objects gives the lesson a clear purpose. However, “all students” and “best” would require evidence from different learners and teaching methods. You could describe museum tasks as one possible way to support interpretation in this lesson. Which learner responses would help you check whether the activity met its objective?",
        criteria: [
          "Names unsupported scope and comparison",
          "Offers a clear revision",
          "Keeps criticism specific and respectful",
        ],
      },
    ],
    quiz: [
      {
        question: "Which pair combines a hedge with a scope restriction?",
        options: [
          "Definitely / all students",
          "May / in this group of 12 participants",
          "Clearly / always",
        ],
        answer: 1,
        explanation:
          "“May” marks possibility; naming the group bounds the population.",
      },
      {
        question: "A genre shift from chat to report requires…",
        options: [
          "Only longer words",
          "Removing every personal voice",
          "Adjusting purpose, audience, evidence and organisation",
        ],
        answer: 2,
        explanation:
          "Register is part of genre, but communicative purpose and structure matter as well.",
      },
      {
        question:
          "What is wrong with “All students may always learn best in museums”?",
        options: [
          "Hedging does not fix unsupported universal scope and comparison",
          "Academic writing cannot use “may”",
          "It contains too little praise",
        ],
        answer: 0,
        explanation:
          "The population and “best” comparison still exceed the available evidence.",
      },
    ],
    assessment:
      "Rewrite “Digital activities prove that every learner understands culture” as a cautious 60–80-word argument for a tutor. State what evidence would be needed; do not invent findings.",
    assessmentSample:
      "Digital activities may support learners’ interpretation of cultural meaning when they require contextual evidence and reflection. This is a teaching possibility, not a finding from this project. To evaluate it, I would compare learners’ explanations before and after the activities, using the same rubric and noting the group size. Completion records alone would not demonstrate cultural understanding.",
    reflection:
      "Which change mattered most in your rewrite: audience, evidence, scope, certainty or tone? Explain one choice you will use in your next assignment.",
    methods: [
      "Discourse analysis",
      "Contextual analysis",
      "Comparative analysis",
    ],
    refs: ["sleep", "phrasebank"],
    teacher: [
      "Pre/while/post reading 12 min: identify stance without requiring specialist neuroscience knowledge.",
      "Input 5 min: model a hedge and a distinct scope restriction.",
      "Genre transformation 20 min: pairs preserve the explicitly illustrative data and change the audience.",
      "Peer-review studio 18 min: three-person groups rotate writer, reviewer and evidence-checker roles.",
      "Assessment 10 min: individual argument; reward justified limits and a viable evidence plan.",
    ],
  },
];
export const modules: Module[] = coreModules.map(expandModule);

export const glossary: [string, string][] = [
  [
    "Anthropocentric approach",
    "A human-centred view of language, attending to its users, experience and cultural interpretation.",
  ],
  [
    "Big C culture",
    "Public cultural products and institutions such as literature, art, history and national symbols.",
  ],
  [
    "Little c culture",
    "Everyday practices and expectations, such as taking turns, arranging meetings or choosing an address form.",
  ],
  [
    "Linguocultureme",
    "A word, phrase, name or text considered together with the cultural meanings it carries.",
  ],
  [
    "Linguocultural field",
    "A reasoned network of related linguistic units and associations around a cultural concept.",
  ],
  [
    "Linguistic worldview",
    "Conventional ways in which a language categorises and represents experience; not a fixed limit on what speakers can think.",
  ],
  [
    "Realia",
    "Culture-specific objects, practices or institutions and the words used for them.",
  ],
  ["Denotation", "The basic referential meaning of a linguistic unit."],
  [
    "Connotation",
    "An additional association, evaluation or emotional meaning in a context.",
  ],
  [
    "Logoepisteme",
    "In the course tradition, a linguistic unit whose interpretation activates shared historical, literary or cultural knowledge.",
  ],
  [
    "Cultural background knowledge",
    "Knowledge beyond grammar and dictionary meanings needed to interpret a reference or practice.",
  ],
  ["Toponym", "A proper name of a geographical place or feature."],
  [
    "Precedent name",
    "A culturally familiar name used to evoke a recognisable quality or situation beyond its original referent.",
  ],
  [
    "Differential feature",
    "A salient trait that a name activates in an allusive use, such as Peter Pan’s not growing up.",
  ],
  [
    "Onomastic phraseology",
    "The study of fixed expressions containing proper names.",
  ],
  ["Heortonym", "A proper name of a festival, holiday or celebration."],
  [
    "Real and quasi-heortonyms",
    "The course distinction between names with religious/traditional feast backgrounds and socially created special-day names; not a universal taxonomy.",
  ],
  [
    "Metonymy",
    "Using a related name or entity to stand for another, such as Houston for Mission Control.",
  ],
  [
    "Implicature",
    "A meaning inferred from an utterance in context rather than explicitly stated.",
  ],
  [
    "Speech act",
    "A communicative action performed through language, such as requesting, offering or apologising.",
  ],
  [
    "Pragmatic failure",
    "A mismatch between an intended communicative action and how it is interpreted.",
  ],
  [
    "Discourse community",
    "People linked by communicative goals and developing expectations about texts and interactions.",
  ],
  [
    "Genre shift",
    "Adapting a text to a new communicative purpose, audience and set of conventions.",
  ],
  [
    "Hedging",
    "Calibrating certainty with wording such as may, appears to or suggests.",
  ],
  [
    "Scope restriction",
    "Naming the population, setting or conditions within which a claim applies.",
  ],
  [
    "Authorial identity",
    "How a writer presents a stance, responsibility and relationship with readers.",
  ],
  [
    "Mediation",
    "Helping people access meaning or communicate across linguistic, cultural or conceptual barriers.",
  ],
  [
    "Ethnographic approach",
    "Learning by observing situated practices, asking neutral questions and reflecting on interpretations.",
  ],
];
export const lectureTitles = [
  "Lecture 1: Introduction to Linguoculturology: Language and Culture",
  "Lecture 2: Linguocultureme; Competence; Linguocultural Fields",
  "Lecture 3: Cultural Meaning, Phraseology and the Linguistic Worldview",
  "Lecture 4: The Historical Development of the Linguocultural Approach (Part 1)",
  "Lecture 5: Authentic and Adapted Texts",
  "Lecture 6: Pragmatics and Intercultural Communication",
  "Lecture 9: Toponyms as Historical and Cultural Markers",
  "Lecture 10: Precedent Names",
  "Lecture 10.1: Onomastic Phraseology",
  "Lecture 11: Museum Pedagogy and Ethnographic Approach",
  "Lecture 12: Heortonyms and Colour Codes",
];
