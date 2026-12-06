import { ModuleResources } from "../components/Pragmatics";
import { useState } from "react";
import {
  ChevronRight,
  Compass,
  Download,
  ExternalLink,
  Printer,
  Search,
  X,
} from "lucide-react";
import { modules, glossary, sources, lectureTitles } from "../content";
import type { Progress } from "../progress";
import { Blocks, LinkOut, PageHeading } from "../components/ui";
import { TeacherNotes } from "../components/TeacherNotes";
import { AuthenticMaterial } from "./ModulePage";
import { downloadText } from "../utils/download";

export function Methodology() {
  const timeline = [
    [
      "Country Studies",
      "Late nineteenth century onward",
      "Geography, institutions, arts and history are taught alongside language. The goal is knowledge about a target-language country.",
    ],
    [
      "Linguo-country Studies",
      "Developed in the second half of the twentieth century",
      "Cultural information is taught through linguistic units. Lecture 4 highlights Vereshchagin and Kostomarov’s Language and Culture (1973) and language’s cumulative function.",
    ],
    [
      "Cultural Studies in language education",
      "Growing emphasis in the 1990s in the course account",
      "Cultural knowledge becomes necessary for communication, rather than additional information. This stage overlaps with other traditions.",
    ],
    [
      "Linguoculturology",
      "Late twentieth century",
      "An interdisciplinary study of language, culture and people. The course associates Maslova, Vorobyov and Teliya with cultural interpretation, units and connotation.",
    ],
    [
      "The Linguocultural Approach",
      "Contemporary teaching application",
      "The linguistic study becomes a teaching design: recognise, decode, compare, practise and reflect on culturally marked language.",
    ],
  ];
  return (
    <>
      <PageHeading
        eyebrow="THE IDEAS BEHIND THE EXPERIENCE"
        title="From knowing words to understanding worlds."
        description="A practical, human-centred approach to English for university learners in Kazakhstan, aged 18–22, at B1–B2."
      />
      <div className="article-layout">
        <div>
          <section className="content-panel">
            <h2>Language, culture and the person</h2>
            <p>
              Language names experience, expresses values, preserves references
              and lets people negotiate meaning. Culture is therefore present
              inside a word, a text or a conversation, as well as in information
              about a country. An anthropocentric approach places the language
              user, their experience and their interpretation at the centre.
            </p>
            <p>
              Beyond Words asks learners to recognise a marked unit, investigate
              context, compare plausible interpretations and communicate an
              explanation. It does not assign a fixed personality to a nation.
              English is used among multilingual people, and classroom analysis
              should accommodate variation within and across communities.
            </p>
            <h3>Big C and Little c</h3>
            <p>
              Big C includes public history, literature, art and institutions.
              Little c includes everyday practices such as negotiating a
              rehearsal time or asking for help. The Apollo 13 reference
              connects public historical memory with an ordinary
              problem-reporting formula. The distinction is useful for selecting
              material, but the two layers often meet.
            </p>
            <h3>Linguoculturemes and background knowledge</h3>
            <p>
              A linguocultureme combines linguistic form with cultural content.
              It can be a word, name, phrase or text. Background knowledge helps
              a reader recognise what the unit evokes: Houston can identify a
              city, or stand for Mission Control in a specific interaction.
              Dictionary meaning alone does not determine the use.
            </p>
          </section>
          <section className="content-panel">
            <span className="eyebrow">A HISTORY OF THE APPROACH</span>
            <h2>Culture moves into the meaning.</h2>
            <p>
              This sequence follows the supplied Lecture 4. It describes
              overlapping emphases in particular teaching traditions, not a
              universal timeline in which one school simply replaced another.
            </p>
            <ol className="timeline">
              {timeline.map(([title, date, body]) => (
                <li key={title}>
                  <span>{date}</span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </li>
              ))}
            </ol>
            <p>
              The focus shifts from information about a country to culturally
              situated meanings within language and their use by people. The
              teaching task shifts with it: learners need evidence, interpretive
              skills and ways to negotiate misunderstanding.
            </p>
          </section>
          <section className="content-panel">
            <h2>Four related competences</h2>
            <div className="competence-grid">
              {[
                [
                  "Linguistic",
                  "Know and use vocabulary, grammar and linguistic patterns.",
                ],
                [
                  "Communicative",
                  "Use language appropriately for a purpose, relationship and setting.",
                ],
                [
                  "Linguocultural",
                  "Recognise, interpret and use cultural meanings encoded in linguistic units.",
                ],
                [
                  "Intercultural",
                  "Compare perspectives, question assumptions and help negotiate meaning across differences.",
                ],
              ].map(([h, p]) => (
                <div key={h}>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </div>
              ))}
            </div>
            <p>
              The course discusses Chomsky’s linguistic competence, Hymes’s
              communicative competence and Vorobyov’s linguocultural tradition.
              These are related for teaching purposes; they are not presented as
              a single direct historical succession.
            </p>
          </section>
          <section className="content-panel">
            <h2>From analysis to a usable lesson</h2>
            <h3>The linguistic aspect</h3>
            <p>
              Identify form, denotation, contextual meaning, cultural
              background, evaluation and appropriate comparison. Field analysis
              maps related units; decoding explains a reference; pragmatic
              analysis links an utterance to action; discourse analysis examines
              purpose, organisation and stance. Etymology is used only when
              supported, and uncertainty remains visible.
            </p>
            <h3>The methodological aspect</h3>
            <p>
              Select a relevant source; define an observable outcome; scaffold
              its language without erasing cultural content; design meaningful
              practice; and assess explanation and use. Each source task follows
              pre-reading prediction, while-reading evidence gathering and
              post-reading communication. Original dialogues are labelled
              separately from authentic extracts.
            </p>
            <h3>Core design principles</h3>
            <p>
              Use authentic, contextualised language; make cultural meaning
              explicit; compare without ranking communities; teach learners to
              investigate independently; connect analysis with communication;
              and reflect on uncertainty. Adapt vocabulary, syntax and task
              demands to B1–B2 while retaining essential references and stance.
            </p>
          </section>
          <section className="content-panel">
            <h2>Why these teaching approaches?</h2>
            <div className="approach-table">
              {[
                [
                  "CLT and role-play",
                  "Module 5",
                  "Clarification has a real conversational consequence; partners negotiate a shared plan.",
                ],
                [
                  "Project-Based Learning",
                  "Modules 1, 3 and 4",
                  "Small public-facing labels and displays require selection, audience awareness and justified interpretation.",
                ],
                [
                  "Case-Based Learning",
                  "Modules 3, 4, 5 and 6",
                  "An ambiguous reference or claim invites alternative explanations and a defensible response.",
                ],
                [
                  "CLIL",
                  "Modules 2, 3 and 4",
                  "Archive, historical and public-symbol content is investigated through English.",
                ],
                [
                  "Museum-Based Learning",
                  "Modules 1, 2 and 3",
                  "Objects, posters and catalogue labels connect visible evidence with cultural memory.",
                ],
                [
                  "Ethnographic Approach",
                  "Module 5",
                  "Consent-based observation and neutral questions separate evidence from assumptions.",
                ],
                [
                  "Concept mapping",
                  "Module 1",
                  "An interactive field makes lexical, figurative and evaluative connections explicit.",
                ],
                [
                  "Authentic text-based learning",
                  "All six modules",
                  "A real message is read for purpose and context, then adapted or explained for another audience.",
                ],
                [
                  "Cultural problem-solving and reflection",
                  "All six modules",
                  "Learners propose a usable explanation, test its limits and revisit an initial assumption.",
                ],
              ].map(([a, m, p]) => (
                <div key={a}>
                  <h3>{a}</h3>
                  <span>{m}</span>
                  <p>{p}</p>
                </div>
              ))}
            </div>
          </section>
          <section className="content-panel">
            <h2>Use it in an English lesson</h2>
            <p>
              Use an expanded 120–130-minute module across two or three
              sessions, or select a source task and a practical case for a
              focused seminar. Learners begin individually, compare
              interpretations in pairs and create a shared product in groups of
              three. The assessment returns to individual application and
              reflection.
            </p>
            <p>
              Before class, review the input and vocabulary. During class, ask
              learners to cite a contextual clue and consider an alternative
              interpretation. Afterwards, use the written-work rubric and
              learner journal to review progress. Teacher mode reveals notes; it
              is a classroom convenience, not a secure exam setting.
            </p>
            <p>
              The outcome is not “knowing six cultural facts”. A learner should
              identify evidence, explain a culturally marked unit, compare
              perspectives without stereotypes and make a communicative choice
              that fits a real audience.
            </p>
            <div className="inline-sources">
              <LinkOut id="corbett" />
              <LinkOut id="cefr" />
            </div>
            <p className="small-note">
              Theory is paraphrased from supplied Lectures 1–6 and 9–12.
              Bibliographic verification of Corbett uses the publisher record;
              the project does not claim a new full-book review.
            </p>
          </section>
        </div>
        <aside className="companion-tip">
          <Compass />
          <h3>A repeatable practice</h3>
          <ol>
            <li>Observe the wording.</li>
            <li>Identify the context.</li>
            <li>Interpret with evidence.</li>
            <li>Compare perspectives.</li>
            <li>Communicate and reflect.</li>
          </ol>
          <a href="#/module/1">
            Try it in Module 1<ChevronRight size={14} />
          </a>
        </aside>
      </div>
    </>
  );
}

export function Glossary() {
  const [query, setQuery] = useState("");
  const results = glossary.filter(([term, def]) =>
    `${term} ${def}`.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <>
      <PageHeading
        eyebrow="YOUR CULTURAL DECODING TOOLKIT"
        title="A little clarity goes a long way."
        description="The key terms used across the course, explained in plain English. Definitions follow the supplied lectures and this project’s teaching context."
      />
      <div className="search-box">
        <Search size={20} />
        <label className="sr-only" htmlFor="glossary-search">
          Search glossary
        </label>
        <input
          id="glossary-search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a term or an idea…"
        />
        {query && (
          <button
            className="icon-button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
          >
            <X size={18} />
          </button>
        )}
      </div>
      <p className="result-count" role="status">
        {results.length} {results.length === 1 ? "term" : "terms"}
        {query ? ` matching “${query}”` : " to explore"}
      </p>
      <dl className="glossary-grid">
        {results.map(([term, def]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{def}</dd>
          </div>
        ))}
      </dl>
      {!results.length && (
        <div className="content-panel">
          <h2>No term found</h2>
          <p>Try a broader word such as “meaning”, “name” or “culture”.</p>
        </div>
      )}
    </>
  );
}

export function References() {
  return (
    <>
      <PageHeading
        eyebrow="EVIDENCE & ACKNOWLEDGEMENTS"
        title="Every reference has a context."
        description="Authentic extracts, cultural interpretation and teaching theory are kept distinct. Original sources were checked on 3 December 2026; new practical-learning resources were checked on 6 December 2026. Page content can change."
      />
      <section className="content-panel">
        <h2>Course materials</h2>
        <p>
          Supplied course documents, author and publication date not stated
          (n.d.). These are the primary theoretical and methodological
          foundation. Titles below identify the lecture and topic; the original
          private files are not redistributed.
        </p>
        <ol className="lecture-list">
          {lectureTitles.map((t) => (
            <li key={t}>{t}. [Unpublished course material].</li>
          ))}
        </ol>
        <p>
          <strong>Primary assignment:</strong>{" "}
          <i>
            Midterm Assessment II: Designing a Teaching Resource Based on the
            Linguocultural Approach to Foreign Language Teaching.
          </i>{" "}
          (n.d.). [Supplied assignment]. The project follows the user’s higher
          minimum of 18 activities rather than the assignment minimum of 12; the
          expanded site now contains 36 activities.
        </p>
      </section>
      <section className="content-panel">
        <h2>Find resources by module</h2>
        <p>
          Open a module’s guide for the purpose, reading focus, linked task and
          limits of every selected resource.
        </p>
        {modules.map((m) => (
          <details key={m.id} className="module-resource-group">
            <summary>
              Module {m.id}: {m.topic}
            </summary>
            <ModuleResources m={m} />
          </details>
        ))}
      </section>
      <section className="content-panel">
        <h2>Authentic materials and verified supporting sources</h2>
        <div className="reference-list">
          {sources.map((s) => (
            <div id={`ref-${s.id}`} key={s.id}>
              <p>
                {s.organisation} ({s.year}).{" "}
                <a href={s.url} target="_blank" rel="noreferrer">
                  <i>{s.title}.</i>
                  <ExternalLink size={13} />
                  <span className="sr-only"> (opens a new tab)</span>
                </a>
              </p>
              <span>{s.use}</span>
            </div>
          ))}
        </div>
      </section>
      <section className="content-panel">
        <h2>Source and originality notes</h2>
        <p>
          Short quotations preserve original wording and have source links.
          B1–B2 adaptations and all teaching scenarios, tasks and sample
          responses are newly written for this project. Adaptations are not
          presented as source quotations. Published extracts are limited to 25
          words per source page; the archival slogan is three words.
        </p>
        <p>
          The identity behind “happy as Larry” and the precise origin of “Gordon
          Bennett!” or “paint the town red” are not asserted. Translation
          prompts are teaching formulations, not traditional sayings or
          historical quotations. The heortonym distinction is attributed to the
          course model.
        </p>
        <p>
          Previous assignments were not available. Originality against them
          cannot be fully verified. The supplied lectures were reviewed to
          choose new principal concepts, authentic texts, cases and activities.
          Sources are credited with available author, organisation, date and
          direct URL; missing dates are marked n.d.
        </p>
      </section>
    </>
  );
}

export function TeacherResources({
  exportJournal,
  progress,
}: {
  exportJournal: () => void;
  progress: Progress;
}) {
  const [selected, setSelected] = useState(1);
  return (
    <>
      <PageHeading
        eyebrow="DESIGNED FOR REAL LESSONS"
        title="A teaching resource, ready to use."
        description="Lesson sequences, methodological rationale, complete objective keys, open-task samples and a practical assessment rubric."
      />
      <div className="resource-actions">
        <button className="button primary" onClick={() => window.print()}>
          <Printer size={17} />
          Print lesson pack
        </button>
        <button className="button secondary" onClick={exportJournal}>
          <Download size={17} />
          Export learning journal
        </button>
        <button
          className="button secondary"
          onClick={() =>
            downloadText(
              "beyond-words-progress.json",
              JSON.stringify(progress, null, 2),
              "application/json",
            )
          }
        >
          <Download size={17} />
          Back up progress
        </button>
      </div>
      <section className="content-panel">
        <h2>Plan, facilitate, review.</h2>
        <p>
          Choose a module below for the complete teacher notes and answer key.
          Print opens a clean, all-six-module lesson pack, including input,
          authentic extracts and adaptations, activity prompts, samples,
          objective questions and answer keys. Learner writing stays in this
          browser unless exported.
        </p>
        <div className="teacher-select">
          <label htmlFor="teacher-module">Lesson plan</label>
          <select
            id="teacher-module"
            value={selected}
            onChange={(e) => setSelected(Number(e.target.value))}
          >
            {modules.map((m) => (
              <option key={m.id} value={m.id}>
                Module {m.id}: {m.topic}
              </option>
            ))}
          </select>
        </div>
        <p className="small-note">
          Teacher mode is an optional display setting. It does not protect
          answer keys with a password.
        </p>
      </section>
      <div className="screen-teacher">
        <TeacherNotes m={modules[selected - 1]} />
      </div>
      <div className="print-pack">
        <h1>Beyond Words — Complete teaching pack</h1>
        <p>B1–B2 · University students in Kazakhstan · Ages 18–22</p>
        {modules.map((m) => (
          <article key={m.id} className="print-module">
            <h1>
              Module {m.id}: {m.title}
            </h1>
            <Blocks items={m.input} />
            <AuthenticMaterial m={m} />
            <h2>Cultural decoding</h2>
            <Blocks items={m.decode} />
            <h2>Cross-cultural comparison</h2>
            <Blocks items={m.comparison} />
            {m.activities.map((a, i) => (
              <section key={a.title}>
                <h2>
                  Activity {i + 1}: {a.title}
                </h2>
                <p>{a.prompt}</p>
                {a.roles &&
                  a.roles.map((r) => (
                    <p key={r.role}>
                      <strong>{r.role}:</strong> {r.brief}
                    </p>
                  ))}
                {a.steps && (
                  <ol>
                    {a.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                )}
                {a.pre && (
                  <>
                    <p>{a.pre}</p>
                    <p>{a.while}</p>
                    <p>{a.post}</p>
                  </>
                )}
                <p className="print-writing-space">
                  Response:
                  __________________________________________________________
                </p>
              </section>
            ))}
            <h2>Knowledge check</h2>
            {m.quiz.map((q) => (
              <div key={q.question}>
                <p>{q.question}</p>
                <ol type="a">
                  {q.options.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ol>
              </div>
            ))}
            <h2>Assessment</h2>
            <p>{m.assessment}</p>
            <h2>Reflection</h2>
            <p>{m.reflection}</p>
            <TeacherNotes m={m} />
          </article>
        ))}
      </div>
    </>
  );
}
