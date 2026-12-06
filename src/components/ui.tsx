import type { ReactNode } from "react";
import { ExternalLink, Check } from "lucide-react";
import type { Input } from "../content";
import { sourceById } from "../content";

export function LinkOut({
  id,
  children,
}: {
  id: string;
  children?: ReactNode;
}) {
  const s = sourceById(id);
  return (
    <a className="source-link" href={s.url} target="_blank" rel="noreferrer">
      {children || s.organisation}
      <ExternalLink size={14} />
      <span className="sr-only"> (opens a new tab)</span>
    </a>
  );
}

export function Blocks({ items }: { items: Input[] }) {
  return (
    <div className="reading-blocks">
      {items.map((b) => (
        <section key={b.title}>
          <h3>{b.title}</h3>
          <p>{b.text}</p>
          {b.examples?.map((example) => (
            <details className="worked-example" key={example.title}>
              <summary>Worked example: {example.title}</summary>
              <p>
                <strong>Situation:</strong> {example.context}
              </p>
              <blockquote>{example.wording}</blockquote>
              <p>
                <strong>Why context matters:</strong> {example.explanation}
              </p>
              <span className="small-note">Original teaching example</span>
            </details>
          ))}
        </section>
      ))}
    </div>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return <span className="tag">{children}</span>;
}

export function PageHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="page-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  );
}

export function SavedAnswer({
  id,
  label,
  value,
  onChange,
  placeholder = "Write your response here…",
  rows = 5,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <div className="answer-field">
      <label htmlFor={id}>{label}</label>
      <textarea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        maxLength={20000}
      />
      <div className="answer-meta">
        <span>{value.length} characters</span>
        <span>
          {value.trim() ? (
            <>
              <Check size={12} />
              Response recorded
            </>
          ) : (
            "Your writing is saved as you type"
          )}
        </span>
      </div>
    </div>
  );
}
