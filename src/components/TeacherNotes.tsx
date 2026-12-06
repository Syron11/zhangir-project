import type { Module } from "../content";
import { ModuleResources, SituationTeachingNotes } from "./Pragmatics";
import { Tag, LinkOut } from "./ui";

export function Rubric({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`rubric ${compact ? "compact" : ""}`}>
      <p>
        <strong>Written work rubric · 10 points</strong>
      </p>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Criterion</th>
              <th>2 points</th>
              <th>1 point</th>
              <th>0 points</th>
            </tr>
          </thead>
          <tbody>
            {[
              [
                "Interpretation",
                "Explains meaning with contextual evidence",
                "Plausible but thinly supported",
                "Literal-only or unsupported",
              ],
              [
                "Cultural comparison",
                "Specific, balanced and qualified",
                "Some comparison; limited qualification",
                "Stereotype or no comparison",
              ],
              [
                "Method and evidence",
                "Applies a named method and source accurately",
                "Partial method or source use",
                "No method or inaccurate evidence",
              ],
              [
                "Application",
                "Clear, appropriate communicative solution",
                "Workable but unclear in places",
                "No usable application",
              ],
              [
                "English and reflection",
                "Understandable B1–B2 English; explains a revised assumption",
                "Meaning mostly clear; brief reflection",
                "Meaning unclear or no reflection",
              ],
            ].map((r) => (
              <tr key={r[0]}>
                {r.map((v, i) =>
                  i === 0 ? (
                    <th scope="row" key={i}>
                      {v}
                    </th>
                  ) : (
                    <td key={i}>{v}</td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="small-note">
        For teacher/peer review of each module’s written portfolio. The three
        quiz items are reported separately as 0–3 and are not a substitute for
        this rubric.
      </p>
    </div>
  );
}

export function TeacherNotes({ m }: { m: Module }) {
  return (
    <section className="content-panel teacher-notes">
      <span className="eyebrow">G / TEACHER’S NOTES & ANSWER KEY</span>
      <h2>{m.topic}</h2>
      <div className="tags">
        <Tag>{m.duration}-minute lesson</Tag>
        <Tag>B1–B2 · ages 18–22</Tag>
      </div>
      <h3>Teaching objectives</h3>
      <ul>
        {m.objectives.map((o) => (
          <li key={o}>{o}</li>
        ))}
      </ul>
      <h3>Materials and preparation</h3>
      <p>
        A device or printed page, writing space, the authentic extract and
        adaptation, and the linked sources for optional inspection. Display the
        module input before activities; sources need internet, while the
        supplied extracts are included in the site.
      </p>
      <p>
        The expanded module includes a 60-minute practical extension. Plan two
        lessons or select cases for a focused seminar; do not rush all examples
        into the original single-session plan.
      </p>
      <h3>Lesson sequence</h3>
      <ol>
        {m.teacher.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
      <h3>Differentiation and grouping</h3>
      <p>
        Begin with individual predictions; use pairs to test interpretations and
        groups of three for the shared product. For B1 learners, pre-teach five
        input words, allow planning in Kazakh or Russian and provide “This may
        mean… because…” as a sentence frame. For B2 learners, require a
        competing interpretation and an evidence limit. Do not turn language
        choice into a cultural deficit.
      </p>
      <h3>Activities, expected responses and rationale</h3>
      {m.activities.map((a, i) => (
        <details className="teacher-answer" key={a.title} open>
          <summary>
            {i + 1}. {a.title}
          </summary>
          <p>
            <strong>{a.approach}:</strong> {a.rationale}
          </p>
          <p>
            <strong>Expected/sample response:</strong> {a.sample}
          </p>
          <ul>
            {a.criteria.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </details>
      ))}
      <SituationTeachingNotes m={m} />
      <h3>Objective answer key</h3>
      <ol>
        {m.quiz.map((q) => (
          <li key={q.question}>
            <strong>{q.options[q.answer]}</strong> — {q.explanation}
          </li>
        ))}
      </ol>
      <h3>Assessment sample</h3>
      <p>{m.assessmentSample}</p>
      <h3>Reflection guidance</h3>
      <p>
        Accept different personal experiences. Look for an initial assumption,
        contextual evidence, an alternative interpretation and a useful next
        question. The answer need not match the sample wording.
      </p>
      <Rubric />
      <h3>Why this lesson develops competence</h3>
      <p>
        Input develops linguistic knowledge. Decoding links a unit’s form with
        cultural background. Comparison asks learners to examine their own
        assumptions. The communicative product applies the analysis for an
        audience; reflection supports intercultural mediation. Use the rubric to
        evaluate those steps, rather than equating page completion with
        competence.
      </p>
      <ModuleResources m={m} />
      <div className="inline-sources">
        {m.refs.map((id) => (
          <LinkOut key={id} id={id} />
        ))}
      </div>
    </section>
  );
}
