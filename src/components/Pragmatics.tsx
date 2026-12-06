import { useState } from "react";
import type { Module } from "../content";
import { sourceById } from "../content";
import { SavedAnswer } from "./ui";

export function SituationExplorer({
  m,
  answers,
  setAnswer,
}: {
  m: Module;
  answers: Record<string, string>;
  setAnswer: (key: string, value: string) => void;
}) {
  const selected =
    m.situations.find((s) => s.id === answers["selected-case"]) ||
    m.situations[0];
  const choice = answers[`case-${selected.id}-choice`];
  const changed = answers[`case-${selected.id}-context`] === "changed";
  return (
    <section className="content-panel situation-explorer">
      <span className="eyebrow">
        PRACTICAL PRAGMATICS · {m.situations.length} SPECIFIC CASES
      </span>
      <h2>Same topic. Different people and purposes.</h2>
      <p>
        These original teaching cases cover common situations and difficult
        variations. Choose a response, consider its likely effect, then change
        the setting. They are models to discuss, not rules about everyone in a
        country.
      </p>
      <label className="tool-label" htmlFor={`situation-${m.id}`}>
        Choose a situation
      </label>
      <select
        id={`situation-${m.id}`}
        value={selected.id}
        onChange={(e) => setAnswer("selected-case", e.target.value)}
      >
        {m.situations.map((s) => (
          <option key={s.id} value={s.id}>
            {s.category}: {s.title}
          </option>
        ))}
      </select>
      <div className="situation-case">
        <span className="material-label">ORIGINAL TEACHING SCENARIO</span>
        <h3>{selected.title}</h3>
        <p>
          <strong>Who, where and what is at stake:</strong> {selected.context}
        </p>
        <p>
          <strong>Speaker’s intention:</strong> {selected.intention}
        </p>
        <fieldset className="situation-choices">
          <legend>
            Which response would you use here? Explain your choice before
            reading the model.
          </legend>
          {[
            { id: "attempt", text: selected.attempt },
            { id: "response", text: selected.response },
          ].map((option) => (
            <button
              key={option.id}
              className={choice === option.id ? "selected" : ""}
              aria-pressed={choice === option.id}
              onClick={() => setAnswer(`case-${selected.id}-choice`, option.id)}
            >
              {option.text}
            </button>
          ))}
        </fieldset>
        {choice && (
          <div className="scenario-feedback" role="status">
            <p>
              <strong>
                {choice === "attempt"
                  ? "A possible interpretation to consider:"
                  : "Why this response can fit:"}
              </strong>{" "}
              {choice === "attempt" ? selected.interpretation : selected.reason}
            </p>
            <p>
              Another interpretation may be possible. Identify evidence for it;
              this choice is not an automatic proficiency grade.
            </p>
          </div>
        )}
        <details className="answer-key">
          <summary>Worked exchange and explanation</summary>
          <p>
            <strong>Possible response:</strong> {selected.response}
          </p>
          <p>
            <strong>Possible next turn:</strong> {selected.followUp}
          </p>
          <p>
            <strong>Why this approach:</strong> {selected.reason}
          </p>
          <p>
            <strong>What could go wrong:</strong> {selected.interpretation}
          </p>
        </details>
        <button
          className="button secondary"
          aria-expanded={changed}
          onClick={() =>
            setAnswer(
              `case-${selected.id}-context`,
              changed ? "original" : "changed",
            )
          }
        >
          {changed ? "Hide the changed setting" : "Change the setting"}
        </button>
        {changed && (
          <div className="changed-situation">
            <h3>What changes, and why?</h3>
            <p>{selected.changedContext}</p>
            <blockquote>{selected.changedResponse}</blockquote>
            <p>
              <strong>Reason for the change:</strong> {selected.changedReason}
            </p>
          </div>
        )}
        <SavedAnswer
          id={`case-note-${m.id}-${selected.id}`}
          label="Your reasoning and revised response"
          value={answers[`case-${selected.id}-note`] || ""}
          onChange={(v) => setAnswer(`case-${selected.id}-note`, v)}
          placeholder="Explain the intention, relevant context, likely interpretation and your revised next turn…"
          rows={4}
        />
      </div>
    </section>
  );
}
export function ModuleResources({ m }: { m: Module }) {
  return (
    <section className="content-panel module-resources">
      <span className="eyebrow">RESOURCES FOR MODULE {m.id}</span>
      <h2>Read with a purpose. Apply what you find.</h2>
      <p>
        Each link below supports a specific analysis or practical task. New
        supporting resources were checked on 6 December 2026. The original
        authentic extracts remain separately identified.
      </p>
      <div className="resource-guide-list">
        {m.resourceGuides.map((g) => {
          const s = sourceById(g.sourceId);
          return (
            <article className="resource-guide" key={g.sourceId}>
              <h3>
                <a href={s.url} target="_blank" rel="noreferrer">
                  {s.title}
                  <span className="sr-only"> (opens a new tab)</span>
                </a>
              </h3>
              <p className="resource-credit">
                {s.organisation} ({s.year})
              </p>
              <dl>
                <div>
                  <dt>Why this resource</dt>
                  <dd>{g.purpose}</dd>
                </div>
                <div>
                  <dt>What to look for</dt>
                  <dd>{g.lookFor}</dd>
                </div>
                <div>
                  <dt>Use it in this module</dt>
                  <dd>{g.apply}</dd>
                </div>
                <div>
                  <dt>Scope and limits</dt>
                  <dd>{g.scope}</dd>
                </div>
              </dl>
            </article>
          );
        })}
      </div>
      <h3>Find the right resource for a new situation</h3>
      <ul>
        <li>
          Identify whether you need a word’s meaning, a historical reference, an
          event’s actual arrangements or a course’s current procedure.
        </li>
        <li>
          For attendance, extensions, appointments or assessment, use your own
          course’s current instructions. Another university’s guidance
          illustrates a practice without setting your rules.
        </li>
        <li>
          Record what the source establishes, what is your interpretation and
          what you still need to ask a person or organiser.
        </li>
      </ul>
    </section>
  );
}
export function SituationTeachingNotes({ m }: { m: Module }) {
  return (
    <section className="pragmatic-teaching-notes">
      <h3>Situation bank: expected reasoning and context changes</h3>
      <p>
        Ask the speaker to choose and justify an approach before revealing a
        model. The listener replies in role; the observer checks whether the
        next action was actually agreed. Accept alternative wording when it fits
        the stated relationship, purpose and constraints.
      </p>
      {m.situations.map((s) => (
        <details className="teacher-answer" key={s.id} open>
          <summary>{s.title}</summary>
          <p>
            <strong>Context:</strong> {s.context}
          </p>
          <p>
            <strong>Intention:</strong> {s.intention}
          </p>
          <p>
            <strong>Risk in the first attempt:</strong> {s.interpretation}
          </p>
          <p>
            <strong>Model:</strong> {s.response}
          </p>
          <p>
            <strong>Next turn:</strong> {s.followUp}
          </p>
          <p>
            <strong>Rationale:</strong> {s.reason}
          </p>
          <p>
            <strong>Changed setting:</strong> {s.changedContext}
          </p>
          <p>
            <strong>Revised approach:</strong> {s.changedResponse}
          </p>
          <p>
            <strong>Why it changes:</strong> {s.changedReason}
          </p>
        </details>
      ))}
    </section>
  );
}
