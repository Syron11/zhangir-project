import { useState, useEffect, useRef } from "react";
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  PenLine,
  RotateCcw,
  Sparkles,
  Users,
  GraduationCap,
} from "lucide-react";
import { modules, sourceById } from "../content";
import type { Module } from "../content";
import { emptyModule, readyToComplete, requiredAnswerKeys } from "../progress";
import type { ModuleProgress } from "../progress";
import { SituationExplorer, ModuleResources } from "../components/Pragmatics";
import { ModuleArt } from "../components/Visuals";
import { Blocks, LinkOut, SavedAnswer, Tag } from "../components/ui";
import { Rubric, TeacherNotes } from "../components/TeacherNotes";
import {
  ConceptMap,
  DecodeCards,
  ColourContext,
  Scenario,
  ClaimBuilder,
} from "../components/InteractiveTools";

export function ModulePage({
  module: m,
  p,
  update,
  teacher,
}: {
  module: Module;
  p: ModuleProgress;
  update: (fn: (p: ModuleProgress) => ModuleProgress) => void;
  teacher: boolean;
}) {
  const [tab, setTab] = useState("overview");
  const [reset, setReset] = useState(false);
  const [notice, setNotice] = useState("");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const dialog = useRef<HTMLDialogElement>(null);
  const resetTrigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (reset) dialog.current?.showModal();
    else if (dialog.current?.open) dialog.current.close();
  }, [reset]);
  useEffect(() => {
    if (!teacher && tab === "teacher") setTab("overview");
  }, [teacher, tab]);
  const setAnswer = (key: string, value: string) =>
    update((old) => ({ ...old, answers: { ...old.answers, [key]: value } }));
  const required = requiredAnswerKeys(m.activities.length);
  const answerCount = required.filter(
    (k) => (p.answers[k] || "").trim().length >= 20,
  ).length;
  const score = m.quiz.filter((q, i) => p.quiz[i] === q.answer).length;
  const ready = readyToComplete(
    p,
    m.quiz.map((q) => q.answer),
    m.activities.length,
  );
  const tabs = [
    ["overview", "Start here"],
    ["source", "Read & decode"],
    ["situations", "Situations & choices"],
    ["practice", "Activities"],
    ["reflect", "Assessment & reflection"],
    ["resources", "Module resources"],
    ...(teacher ? [["teacher", "Teacher notes"]] : []),
  ];
  const changeTab = (value: string) => {
    setTab(value);
    setNotice("");
  };
  return (
    <article className={`module-page theme-${m.color}`}>
      <a className="back-link" href="#/home">
        Learning home <ChevronRight size={14} />
        Module {m.id}
      </a>
      <div className="module-page-heading">
        <div>
          <span className="eyebrow">
            MODULE {String(m.id).padStart(2, "0")} / {m.short.toUpperCase()}
          </span>
          <h1>{m.topic}</h1>
          <p>{m.title}</p>
          <div className="tags">
            <Tag>
              <Clock size={14} />
              {m.duration} minutes
            </Tag>
            <Tag>B1–B2</Tag>
            <Tag>
              <PenLine size={14} />
              {m.activities.length} activities
            </Tag>
            {p.complete && (
              <Tag>
                <CheckCircle2 size={14} />
                Self-marked complete
              </Tag>
            )}
          </div>
        </div>
        <div className="module-heading-art">
          <ModuleArt id={m.id} />
        </div>
      </div>
      {p.answers["activity-0"] && !p.answers["activity-3"] && (
        <p className="saved-work-note">
          Your earlier responses are retained. This expanded module now includes
          six activities; complete the new practical tasks before marking the
          module complete again.
        </p>
      )}
      <div className="module-tabs" role="tablist" aria-label="Module sections">
        {tabs.map(([id, label], i) => (
          <button
            key={id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            id={`tab-${id}`}
            role="tab"
            aria-selected={tab === id}
            aria-controls={`panel-${id}`}
            tabIndex={tab === id ? 0 : -1}
            className={tab === id ? "selected" : ""}
            onClick={() => changeTab(id)}
            onKeyDown={(e) => {
              let next = i;
              if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
              else if (e.key === "ArrowLeft")
                next = (i - 1 + tabs.length) % tabs.length;
              else if (e.key === "Home") next = 0;
              else if (e.key === "End") next = tabs.length - 1;
              else return;
              e.preventDefault();
              changeTab(tabs[next][0]);
              tabRefs.current[next]?.focus();
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="module-layout">
        <div className="module-primary">
          <div
            role="tabpanel"
            id={`panel-${tab}`}
            aria-labelledby={`tab-${tab}`}
            tabIndex={0}
          >
            {tab === "overview" && (
              <>
                <section className="content-panel objectives">
                  <span className="eyebrow">A / LEARNING OBJECTIVES</span>
                  <h2>By the end, you can…</h2>
                  <ul>
                    {m.objectives.map((o) => (
                      <li key={o}>
                        <CheckCircle2 size={19} />
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                </section>
                <section className="content-panel">
                  <span className="eyebrow">
                    B / LINGUISTIC & CULTURAL INPUT
                  </span>
                  <h2>Start with the language.</h2>
                  <p className="editorial-intro">{m.description}</p>
                  <span className="material-label">
                    ORIGINAL TEACHING EXPLANATIONS & EXAMPLES
                  </span>
                  <Blocks items={m.input} />
                  <div className="inline-sources">
                    Supporting sources:{" "}
                    {m.refs.map((id) => (
                      <LinkOut key={id} id={id} />
                    ))}
                  </div>
                </section>
                <button
                  className="button primary"
                  onClick={() => changeTab("source")}
                >
                  Read the authentic material
                  <BookOpen size={16} />
                </button>
              </>
            )}
            {tab === "source" && (
              <>
                <AuthenticMaterial m={m} />
                <section className="content-panel">
                  <span className="eyebrow">
                    C / ANALYSIS & CULTURAL DECODING
                  </span>
                  <h2>Look beneath the surface.</h2>
                  <div className="tags">
                    {m.methods.map((s) => (
                      <Tag key={s}>{s}</Tag>
                    ))}
                  </div>
                  <Blocks items={m.decode} />
                </section>
                <section className="content-panel">
                  <span className="eyebrow">D / CROSS-CULTURAL COMPARISON</span>
                  <h2>Compare perspectives, carefully.</h2>
                  <Blocks items={m.comparison} />
                </section>
                <button
                  className="button primary"
                  onClick={() => changeTab("practice")}
                >
                  Try the activities
                  <PenLine size={16} />
                </button>
              </>
            )}
            {tab === "situations" && (
              <SituationExplorer
                m={m}
                answers={p.answers}
                setAnswer={setAnswer}
              />
            )}
            {tab === "resources" && <ModuleResources m={m} />}
            {tab === "practice" && (
              <>
                <div className="section-intro">
                  <span className="eyebrow">E / TEACHING ACTIVITIES</span>
                  <h2>Make meaning. Make it your own.</h2>
                  <p>
                    These are original teaching tasks. Save your work, then
                    compare it with a sample. Open writing is reviewed by you, a
                    peer or your teacher.
                  </p>
                </div>
                {m.activities.map((a, i) => (
                  <section className="content-panel activity" key={a.title}>
                    <div className="activity-top">
                      <span className="activity-number">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <span className="card-category">{a.kind}</span>
                        <h3>{a.title}</h3>
                      </div>
                    </div>
                    <div className="activity-meta">
                      <span>
                        <Clock size={14} />
                        {a.minutes} min
                      </span>
                      <span>
                        <Users size={14} />
                        {a.grouping}
                      </span>
                    </div>
                    <p>{a.prompt}</p>
                    {a.roles && (
                      <div className="role-cards">
                        {a.roles.map((r) => (
                          <div key={r.role}>
                            <h4>{r.role}</h4>
                            <p>{r.brief}</p>
                          </div>
                        ))}
                      </div>
                    )}
                    {a.steps && (
                      <ol className="practical-steps">
                        {a.steps.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ol>
                    )}
                    {i >= 3 && (
                      <button
                        className="subtle-link"
                        onClick={() => changeTab("situations")}
                      >
                        Open this module’s situation explorer
                      </button>
                    )}
                    {a.pre && (
                      <ol className="reading-stages">
                        <li>
                          <strong>Pre-reading</strong>
                          {a.pre}
                        </li>
                        <li>
                          <strong>While-reading</strong>
                          {a.while}
                        </li>
                        <li>
                          <strong>Post-reading</strong>
                          {a.post}
                        </li>
                      </ol>
                    )}
                    {i === 0 && (
                      <details className="source-reminder">
                        <summary>Revisit the authentic extract</summary>
                        <blockquote>{m.quote}</blockquote>
                        <p>
                          <strong>Adapted B1–B2:</strong> {m.adapted}
                        </p>
                        <LinkOut id={m.sourceId} />
                      </details>
                    )}
                    {i === 1 && m.id === 1 && (
                      <ConceptMap
                        value={p.answers.map || ""}
                        setValue={(v) => setAnswer("map", v)}
                      />
                    )}{" "}
                    {i === 1 && m.id === 3 && <DecodeCards />}
                    {i === 1 && m.id === 4 && <ColourContext />}
                    {i === 1 && m.id === 5 && (
                      <Scenario
                        value={p.answers.scenario || ""}
                        setValue={(v) => setAnswer("scenario", v)}
                      />
                    )}{" "}
                    {i === 2 && m.id === 6 && <ClaimBuilder />}
                    <SavedAnswer
                      id={`activity-${m.id}-${i}`}
                      label="Your response"
                      value={p.answers[`activity-${i}`] || ""}
                      onChange={(v) => setAnswer(`activity-${i}`, v)}
                    />
                    <details className="answer-key">
                      <summary>Sample response & self-review</summary>
                      <p>{a.sample}</p>
                      <ul>
                        {a.criteria.map((c) => (
                          <li key={c}>{c}</li>
                        ))}
                      </ul>
                      <p className="small-note">
                        This sample is one possible response. Your answer has
                        not been automatically evaluated.
                      </p>
                    </details>
                    <div className="method-note">
                      <strong>{a.approach}</strong>
                      <span>{a.rationale}</span>
                    </div>
                  </section>
                ))}
                <button
                  className="button primary"
                  onClick={() => changeTab("reflect")}
                >
                  Check your understanding
                  <CheckCircle2 size={16} />
                </button>
              </>
            )}
            {tab === "reflect" && (
              <>
                <section className="content-panel">
                  <span className="eyebrow">F / ASSESSMENT & REFLECTION</span>
                  <h2>A quick check. A thoughtful pause.</h2>
                  <p>
                    These three questions have objective answers and immediate
                    feedback. You can try again; the current answer is saved.
                  </p>
                  <div className="quiz-score">
                    {score} / {m.quiz.length} correct
                  </div>
                  {m.quiz.map((q, i) => (
                    <fieldset className="quiz-question" key={q.question}>
                      <legend>
                        {i + 1}. {q.question}
                      </legend>
                      {q.options.map((option, j) => (
                        <label
                          className={`quiz-option ${p.quiz[i] === j ? "chosen" : ""}`}
                          key={option}
                        >
                          <input
                            type="radio"
                            name={`q-${m.id}-${i}`}
                            checked={p.quiz[i] === j}
                            onChange={() =>
                              update((old) => ({
                                ...old,
                                quiz: { ...old.quiz, [i]: j },
                              }))
                            }
                          />
                          <span>{option}</span>
                        </label>
                      ))}
                      {p.quiz[i] !== undefined && (
                        <div
                          className={`quiz-feedback ${p.quiz[i] === q.answer ? "correct" : "review"}`}
                          role="status"
                        >
                          <strong>
                            {p.quiz[i] === q.answer
                              ? "Correct."
                              : "Review this choice."}
                          </strong>{" "}
                          {q.explanation}
                        </div>
                      )}
                    </fieldset>
                  ))}
                </section>
                <section className="content-panel">
                  <h2>Apply what you’ve learned.</h2>
                  <p>{m.assessment}</p>
                  <SavedAnswer
                    id={`assessment-${m.id}`}
                    label="Your assessment response"
                    value={p.answers.assessment || ""}
                    onChange={(v) => setAnswer("assessment", v)}
                  />
                  <details className="answer-key">
                    <summary>View a sample & assessment criteria</summary>
                    <p>{m.assessmentSample}</p>
                    <Rubric compact />
                    <p className="small-note">
                      Teacher or self-review required. No automatic score is
                      assigned to this writing.
                    </p>
                  </details>
                </section>
                <section className="content-panel reflection-panel">
                  <span className="eyebrow">YOUR REFLECTION JOURNAL</span>
                  <h2>What changed in your perspective?</h2>
                  <p>{m.reflection}</p>
                  <SavedAnswer
                    id={`reflection-${m.id}`}
                    label="Your reflection"
                    value={p.answers.reflection || ""}
                    onChange={(v) => setAnswer("reflection", v)}
                  />
                </section>
                <section className="content-panel completion-panel">
                  <h3>Ready to close this module?</h3>
                  <p>
                    Complete all {m.activities.length} activities, the
                    assessment and reflection (at least 20 characters each), and
                    answer the 3 objective questions correctly. Then mark your
                    learning complete after reviewing your writing.
                  </p>
                  <p>
                    <strong>
                      {answerCount}/{required.length} written responses recorded
                      · {score}/3 objective answers correct
                    </strong>
                  </p>
                  <button
                    disabled={!ready}
                    className="button primary"
                    onClick={() => {
                      update((old) => ({ ...old, complete: !old.complete }));
                      setNotice(
                        p.complete
                          ? "Module reopened."
                          : "Module marked complete. This records your self-review, not a teacher grade.",
                      );
                    }}
                  >
                    <CheckCircle2 size={17} />
                    {p.complete
                      ? "Reopen module"
                      : "I reviewed my work — mark complete"}
                  </button>
                  {notice && <p role="status">{notice}</p>}
                </section>
              </>
            )}
            {tab === "teacher" && teacher && <TeacherNotes m={m} />}
          </div>
        </div>
        <aside className="module-companion">
          <div className="companion-card">
            <span className="eyebrow">IN THIS MODULE</span>
            {tabs.map(([id, label]) => (
              <button
                key={id}
                className={tab === id ? "current" : ""}
                onClick={() => changeTab(id)}
              >
                {label}
                <ChevronRight size={14} />
              </button>
            ))}
            <div className="companion-progress">
              <span>
                Written work{" "}
                <strong>
                  {answerCount}/{required.length}
                </strong>
              </span>
              <div className="thin-progress">
                <span
                  style={{ width: `${(answerCount / required.length) * 100}%` }}
                />
              </div>
              <span>
                Knowledge check <strong>{score}/3</strong>
              </span>
            </div>
            <p className="small-note">
              Responses stay in this browser. Completion records your
              self-review.
            </p>
          </div>
          <div className="companion-tip">
            <Sparkles size={20} />
            <h3>Stay curious.</h3>
            <p>
              What else could this mean? What evidence would help you decide?
            </p>
            <a href="#/glossary">
              Look up a term
              <ChevronRight size={14} />
            </a>
          </div>
          <button
            className="reset-button"
            ref={resetTrigger}
            onClick={() => setReset(true)}
          >
            <RotateCcw size={14} />
            Reset this module
          </button>
        </aside>
      </div>
      <div className="module-pagination">
        {m.id > 1 ? (
          <a href={`#/module/${m.id - 1}`}>Previous module</a>
        ) : (
          <a href="#/home">Learning home</a>
        )}
        {m.id < 6 ? (
          <a href={`#/module/${m.id + 1}`}>
            Next: {modules[m.id].short}
            <ChevronRight size={15} />
          </a>
        ) : (
          <a href="#/teachers">
            Explore teacher resources
            <GraduationCap size={15} />
          </a>
        )}
      </div>
      <dialog
        ref={dialog}
        className="reset-dialog"
        onCancel={() => setReset(false)}
        onClose={() => {
          setReset(false);
          resetTrigger.current?.focus();
        }}
      >
        <h2>Reset module {m.id}?</h2>
        <p>
          This removes its saved writing, quiz answers and completion. Other
          modules are kept.
        </p>
        <div>
          <button
            className="button secondary"
            autoFocus
            onClick={() => setReset(false)}
          >
            Keep my work
          </button>
          <button
            className="button danger"
            onClick={() => {
              update(() => emptyModule());
              setReset(false);
              setNotice("Module reset.");
            }}
          >
            Reset module
          </button>
        </div>
      </dialog>
    </article>
  );
}

export function AuthenticMaterial({ m }: { m: Module }) {
  const source = sourceById(m.sourceId);
  return (
    <section className="content-panel authentic">
      <span className="eyebrow">B / AUTHENTIC & ADAPTED MATERIAL</span>
      <h2>Real words. A closer reading.</h2>
      <p className="source-credit">
        {source.organisation} ({source.year}). <i>{source.title}.</i>
      </p>
      <div className="authentic-pair">
        <div>
          <span className="material-label">
            AUTHENTIC EXTRACT · ORIGINAL WORDING
          </span>
          <blockquote>“{m.quote}”</blockquote>
          <LinkOut id={m.sourceId}>View original source</LinkOut>
        </div>
        <div>
          <span className="material-label">ADAPTED VERSION · B1–B2</span>
          <p>{m.adapted}</p>
          <span className="small-note">
            Teaching adaptation by Beyond Words
          </span>
        </div>
      </div>
      <dl className="adaptation-notes">
        <div>
          <dt>Culturally significant elements</dt>
          <dd>{m.significant}</dd>
        </div>
        <div>
          <dt>What we changed</dt>
          <dd>{m.adaptation}</dd>
        </div>
        <div>
          <dt>What we preserved</dt>
          <dd>{m.preserved}</dd>
        </div>
      </dl>
      <p className="small-note">
        Activity 1 uses a pre-reading, while-reading and post-reading sequence
        with this material.
      </p>
    </section>
  );
}
