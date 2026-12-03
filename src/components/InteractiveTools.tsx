import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { SavedAnswer } from "./ui";

export function ConceptMap({
  value,
  setValue,
}: {
  value: string;
  setValue: (v: string) => void;
}) {
  const [selected, setSelected] = useState("Words");
  const branches: Record<string, string> = {
    Words:
      "Patch, stitch, restore, maintain. Which describe an action, and which imply preventing future damage?",
    Idioms:
      "Mend fences: improve relations after disagreement. The imagined physical barrier becomes a social image.",
    Proverb:
      "A stitch in time saves nine. Early repair becomes a model for preventing larger problems.",
    Metaphor:
      "“Our friendship needs repair.” An original example presents a relationship as something that can be damaged and restored.",
    Values:
      "Care, usefulness and prevention are possible values in these texts. They are interpretations to support, not national traits.",
    Comparison:
      "Compare Kazakh жөндеу and Russian наладить отношения in specific sentences. A translation may preserve purpose while changing imagery.",
  };
  return (
    <div className="interactive-tool">
      <span className="eyebrow">EXPLORE THE LINGUOCULTURAL FIELD</span>
      <div className="concept-map">
        <div className="concept-centre">
          REPAIR<small>word + context + culture</small>
        </div>
        {Object.keys(branches).map((name, i) => (
          <button
            key={name}
            className={`branch branch-${i} ${selected === name ? "selected" : ""}`}
            aria-pressed={selected === name}
            onClick={() => setSelected(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="map-explanation" role="status">
        <strong>{selected}</strong>
        <p>{branches[selected]}</p>
      </div>
      <SavedAnswer
        id="map-extension"
        label="Extend the field with your own unit and connection"
        rows={2}
        value={value}
        onChange={setValue}
      />
    </div>
  );
}

export function DecodeCards() {
  const [active, setActive] = useState(0);
  const cards = [
    [
      "Houston",
      "Oikonym → Apollo 13 context → Mission Control. It is a metonymic addressee in the extract; it is literal geography in “I live in Houston”.",
    ],
    [
      "Peter Pan",
      "Literary source → not growing up → youthful energy or avoidance of responsibility. Tone and surrounding behaviour determine evaluation.",
    ],
    [
      "Happy as Larry",
      "Stereotyped simile → very happy. ANU notes an uncertain origin; a specific identity for Larry is not established.",
    ],
    [
      "World Bicycle Day",
      "Heortonym → 3 June → socially created awareness day. A quasi-heortonym in the course model; not a figurative idiom.",
    ],
  ];
  return (
    <div className="interactive-tool">
      <span className="eyebrow">CULTURAL DECODER</span>
      <div className="decoder-options">
        {cards.map(([name], i) => (
          <button
            key={name}
            aria-pressed={active === i}
            className={active === i ? "selected" : ""}
            onClick={() => setActive(i)}
          >
            {name}
          </button>
        ))}
      </div>
      <p className="map-explanation" role="status">
        {cards[active][1]}
      </p>
    </div>
  );
}

export function ColourContext() {
  const [value, setValue] = useState("festival");
  const texts: Record<string, string> = {
    festival:
      "A landmark is lit green on 17 March in a documented St Patrick’s Day campaign. Date and organiser support a celebration reading.",
    recycling:
      "A campus recycling sign uses green beside a recycling symbol and sorting instructions. Here the evidence supports an environmental purpose.",
    scarf:
      "A person wears a green scarf on an ordinary day. Without further evidence, it may simply be a clothing choice.",
  };
  return (
    <div className="interactive-tool">
      <label className="tool-label" htmlFor="colour-context">
        Keep the colour. Change the context.
      </label>
      <select
        id="colour-context"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      >
        <option value="festival">Green-lit landmark, 17 March</option>
        <option value="recycling">Green recycling sign</option>
        <option value="scarf">Green scarf, ordinary day</option>
      </select>
      <div className="colour-swatch" aria-hidden="true" />
      <p role="status">{texts[value]}</p>
    </div>
  );
}

export function Scenario({
  value,
  setValue,
}: {
  value: string;
  setValue: (v: string) => void;
}) {
  const [follow, setFollow] = useState(false);
  const options = [
    [
      "assume",
      "“So you do not want to rehearse.”",
      "This treats a scheduling hint as a refusal. Sam could still be free later. A clarification would keep that option open.",
    ],
    [
      "clarify",
      "“Would seven work? We could start in the practice room.”",
      "This checks the time and proposes a clear next step. Sam can accept or explain another constraint.",
    ],
    [
      "ignore",
      "“Great. See you at six.”",
      "This overlooks the stated conflict. Both people may leave with different expectations.",
    ],
  ];
  return (
    <div className="interactive-tool">
      <span className="eyebrow">YOU ARE DANI</span>
      <div className="dialogue">
        <p>
          <strong>Dani</strong> Can we rehearse at six?
        </p>
        <p>
          <strong>Sam</strong> My lab finishes at six-thirty.
        </p>
      </div>
      <p>What would you say next?</p>
      <div className="scenario-options">
        {options.map(([id, line]) => (
          <button
            key={id}
            aria-pressed={value === id}
            className={value === id ? "selected" : ""}
            onClick={() => {
              setValue(id);
              setFollow(false);
            }}
          >
            {line}
          </button>
        ))}
      </div>
      {value && (
        <div className="scenario-feedback" role="status">
          <p>{options.find((o) => o[0] === value)?.[2]}</p>
          <button className="subtle-link" onClick={() => setFollow((v) => !v)}>
            {follow ? "Hide the next turn" : "Reveal a possible next turn"}
            <ChevronRight size={14} />
          </button>
          {follow && (
            <p>
              <strong>Sam:</strong>{" "}
              {value === "clarify"
                ? "“Seven works. I’ll be there and ready to start.”"
                : value === "assume"
                  ? "“I do want to rehearse. I just cannot get there by six.”"
                  : "“Wait — my lab ends after six. Could we choose a later time?”"}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export function ClaimBuilder() {
  const [scope, setScope] = useState("in this lesson");
  const [hedge, setHedge] = useState("may");
  return (
    <div className="interactive-tool">
      <span className="eyebrow">TRY A NARROWER CLAIM</span>
      <div className="claim-controls">
        <label>
          Scope
          <select value={scope} onChange={(e) => setScope(e.target.value)}>
            <option>in this lesson</option>
            <option>among these participants</option>
            <option>under these conditions</option>
          </select>
        </label>
        <label>
          Certainty
          <select value={hedge} onChange={(e) => setHedge(e.target.value)}>
            <option>may</option>
            <option>might</option>
            <option>could</option>
          </select>
        </label>
      </div>
      <p className="built-claim" role="status">
        Museum tasks {hedge} support cultural interpretation {scope}.
      </p>
      <p className="small-note">
        A possible formulation, not a research finding. Add evidence and specify
        which tasks and learners before making a claim.
      </p>
    </div>
  );
}
