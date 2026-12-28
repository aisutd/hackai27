"use client";

import { createContext, useContext, useId, type CSSProperties, type ReactNode } from "react";
import { RESUME_REQUIRED, type Application } from "@/data/application";

type Key = keyof Application;
type ListKey = { [K in Key]: Application[K] extends string[] ? K : never }[Key];
type TextKey = { [K in Key]: Application[K] extends string ? K : never }[Key];
type BoolKey = { [K in Key]: Application[K] extends boolean ? K : never }[Key];

export type FormApi = {
  data: Application;
  set: <K extends Key>(key: K, value: Application[K]) => void;
  /** Field → message, only for the page the reader just tried to leave. */
  errors: Partial<Record<Key | "resume", string>>;
  /** File name of the resume attached to the saved application. */
  resumeName: string | null;
  resumeBusy: boolean;
  /** Uploads the file, or removes the current resume when null. */
  setResume: (f: File | null) => void;
};

export const FormContext = createContext<FormApi | null>(null);

function useForm() {
  const ctx = useContext(FormContext);
  if (!ctx) throw new Error("Application fields must sit inside <FormContext>");
  return ctx;
}

function Label({ htmlFor, children, required, optional }: { htmlFor?: string; children: ReactNode; required?: boolean; optional?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="ap-label">
      {children}
      {required && <span aria-hidden> *</span>}
      {optional && <em> (optional)</em>}
    </label>
  );
}

function Legend({ children, required, optional }: { children: ReactNode; required?: boolean; optional?: boolean }) {
  return (
    <legend className="ap-label">
      {children}
      {required && <span aria-hidden> *</span>}
      {optional && <em> (optional)</em>}
    </legend>
  );
}

function Hint({ id, children }: { id: string; children?: ReactNode }) {
  return children ? (
    <p id={id} className="ap-hint">
      {children}
    </p>
  ) : null;
}

function Err({ id, msg }: { id: string; msg?: string }) {
  return msg ? (
    <p id={id} className="ap-err" role="alert">
      ⚠ {msg}
    </p>
  ) : null;
}

const describedBy = (...ids: (string | false | undefined)[]) => ids.filter(Boolean).join(" ") || undefined;

/** Single-line text. */
export function TextField({
  name,
  label,
  hint,
  placeholder,
  type = "text",
  required,
  optional,
  autoComplete,
}: {
  name: TextKey;
  label: string;
  hint?: ReactNode;
  placeholder?: string;
  type?: "text" | "email" | "url";
  required?: boolean;
  optional?: boolean;
  autoComplete?: string;
}) {
  const { data, set, errors } = useForm();
  const id = useId();
  const err = errors[name];
  return (
    <div className="ap-field" data-field={name}>
      <Label htmlFor={id} required={required} optional={optional}>
        {label}
      </Label>
      <Hint id={`${id}-h`}>{hint}</Hint>
      <input
        id={id}
        name={name}
        type={type}
        className="ap-input"
        placeholder={placeholder}
        autoComplete={autoComplete}
        value={data[name]}
        required={required}
        aria-invalid={err ? true : undefined}
        aria-describedby={describedBy(hint !== undefined && `${id}-h`, err && `${id}-e`)}
        onChange={(e) => set(name, e.target.value)}
      />
      <Err id={`${id}-e`} msg={err} />
    </div>
  );
}

export function SelectField({
  name,
  label,
  hint,
  placeholder,
  options,
  required,
  value,
  onChange,
  error,
}: {
  name: TextKey;
  label: string;
  hint?: ReactNode;
  placeholder: string;
  options: readonly string[];
  required?: boolean;
  value?: string;
  onChange?: (value: string) => void;
  error?: string;
}) {
  const { data, set, errors } = useForm();
  const id = useId();
  const err = error ?? errors[name];
  const selectValue = value ?? data[name];

  return (
    <div className="ap-field" data-field={name}>
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      <Hint id={`${id}-h`}>{hint}</Hint>
      <span className="ap-select">
        <select
          id={id}
          name={name}
          className="ap-input"
          value={selectValue}
          required={required}
          aria-invalid={err ? true : undefined}
          aria-describedby={describedBy(hint !== undefined && `${id}-h`, err && `${id}-e`)}
          onChange={(e) => {
            if (onChange) onChange(e.target.value);
            else set(name, e.target.value);
          }}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </span>
      <Err id={`${id}-e`} msg={err} />
    </div>
  );
}

/** Radio group drawn as outlined option bars. */
export function Choices({
  name,
  label,
  hint,
  options,
  cols = 1,
  flow = "row",
  required,
}: {
  name: TextKey;
  label: string;
  hint?: ReactNode;
  options: string[];
  cols?: number;
  /** "column" fills down each column first, as some Figma grids do. */
  flow?: "row" | "column";
  required?: boolean;
}) {
  const { data, set, errors } = useForm();
  const id = useId();
  const err = errors[name];
  const rows = Math.ceil(options.length / cols);
  return (
    <fieldset
      className="ap-field ap-group"
      data-field={name}
      aria-invalid={err ? true : undefined}
      aria-describedby={describedBy(hint !== undefined && `${id}-h`, err && `${id}-e`)}
    >
      <Legend required={required}>{label}</Legend>
      <Hint id={`${id}-h`}>{hint}</Hint>
      <div
        className="ap-options"
        style={{
          gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
          ...(flow === "column" ? { gridAutoFlow: "column", gridTemplateRows: `repeat(${rows}, auto)` } : null),
        }}
      >
        {options.map((o) => (
          <label key={o} className="ap-option">
            <input type="radio" name={name} value={o} checked={data[name] === o} onChange={() => set(name, o)} required={required} />
            <span className="ap-mark ap-mark--radio" aria-hidden />
            <span>{o}</span>
          </label>
        ))}
      </div>
      <Err id={`${id}-e`} msg={err} />
    </fieldset>
  );
}

/** Checkbox group ("select all that apply"). */
export function Checks({
  name,
  label,
  hint,
  options,
  cols = 4,
  required,
  optional,
}: {
  name: ListKey;
  label: string;
  hint?: ReactNode;
  options: string[];
  cols?: number;
  required?: boolean;
  optional?: boolean;
}) {
  const { data, set, errors } = useForm();
  const id = useId();
  const err = errors[name];
  const picked = data[name];
  return (
    <fieldset
      className="ap-field ap-group"
      data-field={name}
      aria-invalid={err ? true : undefined}
      aria-describedby={describedBy(hint !== undefined && `${id}-h`, err && `${id}-e`)}
    >
      <Legend required={required} optional={optional}>
        {label}
      </Legend>
      <Hint id={`${id}-h`}>{hint}</Hint>
      <div className="ap-options ap-options--checks" style={{ "--cols": cols } as CSSProperties}>
        {options.map((o) => (
          <label key={o} className="ap-option">
            <input
              type="checkbox"
              name={name}
              value={o}
              checked={picked.includes(o)}
              onChange={(e) => set(name, e.target.checked ? [...picked, o] : picked.filter((p) => p !== o))}
            />
            <span className="ap-mark" aria-hidden />
            <span>{o}</span>
          </label>
        ))}
      </div>
      <Err id={`${id}-e`} msg={err} />
    </fieldset>
  );
}

/** One required yes/agree checkbox. */
export function Agree({ name, children }: { name: BoolKey; children: ReactNode }) {
  const { data, set, errors } = useForm();
  const id = useId();
  const err = errors[name];
  return (
    <div className="ap-agree" data-field={name}>
      <label className="ap-option">
        <input
          type="checkbox"
          name={name}
          checked={data[name]}
          required
          aria-invalid={err ? true : undefined}
          aria-describedby={err ? `${id}-e` : undefined}
          onChange={(e) => set(name, e.target.checked)}
        />
        <span className="ap-mark" aria-hidden />
        <span>{children}</span>
      </label>
      <Err id={`${id}-e`} msg={err} />
    </div>
  );
}

export function TextArea({
  name,
  label,
  hint,
  placeholder,
  max,
  rows = 3,
  required,
  optional,
}: {
  name: TextKey;
  label: string;
  hint?: ReactNode;
  placeholder?: string;
  max?: number;
  rows?: number;
  required?: boolean;
  optional?: boolean;
}) {
  const { data, set, errors } = useForm();
  const id = useId();
  const err = errors[name];
  const value = data[name];
  return (
    <div className="ap-field" data-field={name}>
      <Label htmlFor={id} required={required} optional={optional}>
        {label}
      </Label>
      <Hint id={`${id}-h`}>{hint}</Hint>
      <textarea
        id={id}
        name={name}
        className="ap-input ap-textarea"
        rows={rows}
        maxLength={max}
        placeholder={placeholder}
        value={value}
        required={required}
        aria-invalid={err ? true : undefined}
        aria-describedby={describedBy(hint !== undefined && `${id}-h`, err && `${id}-e`)}
        onChange={(e) => set(name, e.target.value)}
      />
      {max && (
        <span className="ap-count" aria-hidden>
          {value.length.toLocaleString()} / {max.toLocaleString()}
        </span>
      )}
      <Err id={`${id}-e`} msg={err} />
    </div>
  );
}

export function ResumeField() {
  const { resumeName, resumeBusy, setResume, errors } = useForm();
  const id = useId();
  const err = errors.resume;
  return (
    <div className="ap-field" data-field="resume">
      <Label htmlFor={id} required={RESUME_REQUIRED} optional={!RESUME_REQUIRED}>
        Resume
      </Label>
      <Hint id={`${id}-h`}>Your resume will only be shared with organizers and industry partners.</Hint>
      <div className="ap-file">
        <input
          id={id}
          type="file"
          name="resume"
          accept=".pdf,.doc,.docx,application/pdf"
          className="sr-only"
          aria-invalid={err ? true : undefined}
          aria-describedby={describedBy(`${id}-h`, err && `${id}-e`)}
          disabled={resumeBusy}
          onChange={(e) => {
            const file = e.target.files?.[0];
            // Reset so picking the same file again (after a failed upload) still fires.
            e.target.value = "";
            if (file) setResume(file);
          }}
        />
        <label htmlFor={id} className="ap-file-btn pixel">
          {resumeName ? "REPLACE" : "ADD FILE"}
        </label>
        <span className="ap-file-name" aria-live="polite">
          {resumeBusy ? "Uploading…" : (resumeName ?? "No file attached")}
        </span>
        {resumeName && !resumeBusy && (
          <button type="button" className="ap-file-btn pixel" onClick={() => setResume(null)}>
            REMOVE
          </button>
        )}
      </div>
      <Err id={`${id}-e`} msg={err} />
    </div>
  );
}

export function TeamMembersFields() {
  const form = useContext(FormContext);
  if (!form || form.data.team !== "I have a team") return null;

  const members = form.data.teamMembers;
  const setSlot = (index: number, value: string) => {
    const next = [members[0] ?? "", members[1] ?? "", members[2] ?? ""];
    next[index] = value;
    form.set("teamMembers", next);
  };

  return (
    <fieldset className="ap-field ap-group" data-field="teamMembers">
      <legend className="ap-label">
        Teammate Emails <em>(at least 1)</em>
      </legend>
      <p className="ap-hint">Up to 3 other teammates (4 max per team).</p>
      <div className="flex flex-col gap-2">
        {[0, 1, 2].map((i) => (
          <div className="flex gap-4" key={i}>
            <label htmlFor={`team-member-${i}`} className="ap-label">
              Partner {i + 1}
            </label>
            <input
              id={`team-member-${i}`}
              type="text"
              className="ap-input"
              placeholder={`Teammate ${i + 1} email`}
              value={members[i] ?? ""}
              onChange={(e) => setSlot(i, e.target.value)}
            />
          </div>
        ))}
      </div>
    </fieldset>
  );
}