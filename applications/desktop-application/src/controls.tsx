import { createContext, useContext, useRef, useState } from 'react';
import type { AnchorHTMLAttributes, HTMLAttributes, ReactNode } from 'react';

type Values = Record<string, string | boolean>;
type PrototypeContextValue = {
  values: Values;
  setValue: (key: string, value: string | boolean) => void;
  navigate: (page: string) => void;
  showPolicy: (title: string) => void;
};
const PrototypeContext = createContext<PrototypeContextValue | null>(null);

function usePrototype() {
  const context = useContext(PrototypeContext);
  if (!context) throw new Error('Controls must be rendered inside PrototypeProvider.');
  return context;
}

export function PrototypeProvider({ children, navigate }: { children: ReactNode; navigate: (page: string) => void }) {
  // In-memory only: refreshing the page clears all values.
  const [values, setValues] = useState<Values>({});
  const [policyTitle, setPolicyTitle] = useState('');
  const dialog = useRef<HTMLDialogElement>(null);
  const submitDialog = useRef<HTMLDialogElement>(null);
  function showPolicy(title: string) {
    setPolicyTitle(title);
    dialog.current?.showModal();
  }
  return (
    <PrototypeContext.Provider value={{ values, setValue: (key, value) => setValues(previous => ({ ...previous, [key]: value })), navigate: page => {
      if (page === 'confirmation') submitDialog.current?.showModal();
      else navigate(page);
    }, showPolicy }}>
      {children}
      <dialog ref={dialog} className="policy-dialog" aria-labelledby="policy-title">
        <h2 id="policy-title">{policyTitle}</h2>
        <p>The official event policy will be available with the live application.</p>
        <form method="dialog"><button type="submit">Close</button></form>
      </dialog>
      <dialog ref={submitDialog} className="policy-dialog submit-dialog" aria-labelledby="submit-title" aria-describedby="submit-description">
        <h2 id="submit-title">Ready to submit?</h2>
        <p id="submit-description">Are you sure you’re ready to submit your application? You can go back and review your answers first.</p>
        <div className="dialog-actions">
          <button type="button" className="secondary" autoFocus onClick={() => submitDialog.current?.close()}>Keep editing</button>
          <button type="button" onClick={() => { submitDialog.current?.close(); navigate('confirmation'); }}>Yes, submit</button>
        </div>
      </dialog>
    </PrototypeContext.Provider>
  );
}

type TextFieldProps = HTMLAttributes<HTMLDivElement> & {
  fieldKey: string;
  label: string;
  kind: 'input' | 'textarea' | 'select';
  placeholder: string;
  controlClassName: string;
};

const majors = ['Computer Science', 'Artificial Intelligence', 'Data Science', 'Software Engineering', 'Computer Engineering', 'Electrical Engineering', 'Mathematics', 'Business', 'Design', 'Other'];

export function TextField({ fieldKey, label, kind, placeholder, controlClassName, className, ...props }: TextFieldProps) {
  const { values, setValue } = usePrototype();
  const value = String(values[fieldKey] ?? '');
  const common = { name: fieldKey, 'aria-label': label, className: `${controlClassName} field-control`, value };
  return (
    <div {...props} className={`${className} field field--${kind}`}>
      {kind === 'textarea' ? (
        <textarea {...common} placeholder={placeholder} maxLength={1500} onChange={event => setValue(fieldKey, event.target.value)} />
      ) : kind === 'select' ? (
        <>
          <select {...common} onChange={event => setValue(fieldKey, event.target.value)}>
            <option value="" disabled>{placeholder}</option>
            {majors.map(major => <option key={major} value={major}>{major}</option>)}
          </select>
          <span className="select-chevron" aria-hidden="true">⌄</span>
        </>
      ) : (
        <input {...common} type={/email/i.test(label) ? 'email' : 'text'} placeholder={placeholder}
          autoComplete={label === 'First name' ? 'given-name' : label === 'Last name' ? 'family-name' : /email/i.test(label) ? 'email' : 'off'}
          spellCheck={!/email|NetID|Discord|Links/.test(label)} onChange={event => setValue(fieldKey, event.target.value)} />
      )}
    </div>
  );
}

type ChoiceProps = HTMLAttributes<HTMLLabelElement> & {
  fieldKey: string;
  value: string;
  type: 'radio' | 'checkbox';
  iconClassName: string;
  icon: ReactNode;
};

export function Choice({ fieldKey, value, type, iconClassName, icon, className, children, ...props }: ChoiceProps) {
  const { values, setValue } = usePrototype();
  const key = type === 'checkbox' ? `${fieldKey}/${value}` : fieldKey;
  const checked = type === 'checkbox' ? values[key] === true : values[key] === value;
  return (
    <label {...props} className={`${className} choice`}>
      <span className={`${iconClassName} choice-icon ${type}`}>
        {icon}
        <input type={type} name={fieldKey} value={value} aria-label={value} checked={checked}
          onChange={event => setValue(key, type === 'checkbox' ? event.target.checked : value)} />
      </span>
      {children}
    </label>
  );
}

type FilePickerProps = HTMLAttributes<HTMLDivElement> & {
  buttonClassName: string;
  buttonTextClassName: string;
  filenameClassName: string;
};

export function FilePicker({ buttonClassName, buttonTextClassName, filenameClassName, children: _children, className, ...props }: FilePickerProps) {
  const [filename, setFilename] = useState('');
  return (
    <div {...props} className={`${className} file-picker`}>
      <label className={`${buttonClassName} file-trigger`}>
        <span className={buttonTextClassName}>ADD FILE</span>
        <input type="file" accept=".pdf,.doc,.docx" aria-label="Attach your résumé"
          onChange={event => setFilename(event.target.files?.[0]?.name ?? '')} />
      </label>
      <p className={`${filenameClassName} filename`} title={filename}>{filename || 'No file attached'}</p>
    </div>
  );
}

type PageLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string };

export function PageLink({ to, children, ...props }: PageLinkProps) {
  const { navigate } = usePrototype();
  return <a {...props} href={`#${to}`} onClick={event => { event.preventDefault(); navigate(to); }}>{children}</a>;
}

export function PolicyLink({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  const { showPolicy } = usePrototype();
  return <button type="button" className={`${className} policy-link`} onClick={() => showPolicy(title)}>{children}</button>;
}
