import { useId } from "react";

// One labelled input. It holds no state of its own: the form above it owns
// the value and hears about every keystroke. That is a controlled input.
export default function Field({ field, value, onChange }) {
  const id = useId();
  const hintId = `${id}-hint`;
  const Control = field.multiline ? "textarea" : "input";

  return (
    <div className="field">
      <label htmlFor={id}>
        {field.label}
        {field.required && <span className="required"> (required)</span>}
      </label>
      <Control
        id={id}
        name={field.name}
        type={field.multiline ? undefined : (field.type ?? "text")}
        rows={field.multiline ? 4 : undefined}
        value={value}
        onChange={onChange}
        required={field.required}
        autoComplete={field.autoComplete ?? "off"}
        aria-describedby={field.hint ? hintId : undefined}
      />
      {field.hint && (
        <p className="hint" id={hintId}>
          {field.hint}
        </p>
      )}
    </div>
  );
}
