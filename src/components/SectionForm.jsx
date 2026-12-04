import { useState } from "react";
import Field from "./Field.jsx";
import "../styles/form.css";

// The form used by every section. It keeps a draft of the values in its own
// state while you type. Nothing reaches the CV until Submit, so Cancel only
// has to throw the draft away.
export default function SectionForm({ legend, fields, initialValues, onSubmit, onCancel, validate }) {
  const [draft, setDraft] = useState(initialValues);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    // A new object every time. State is never changed in place.
    setDraft({ ...draft, [event.target.name]: event.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const values = { ...draft };
    for (const field of fields) values[field.name] = values[field.name].trim();

    const problem = validate ? validate(values) : "";
    setError(problem);
    if (!problem) onSubmit(values);
  };

  return (
    <form className="section-form" onSubmit={handleSubmit}>
      <fieldset>
        <legend>{legend}</legend>
        {fields.map((field) => (
          <Field key={field.name} field={field} value={draft[field.name]} onChange={handleChange} />
        ))}
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <div className="form-actions">
          <button type="submit" className="primary">
            Submit
          </button>
          {onCancel && (
            <button type="button" onClick={onCancel}>
              Cancel
            </button>
          )}
        </div>
      </fieldset>
    </form>
  );
}
