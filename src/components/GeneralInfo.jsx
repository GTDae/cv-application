import { useState } from "react";
import { generalFields } from "../data.js";
import SectionForm from "./SectionForm.jsx";

// Name, email and phone. The details themselves live in App and arrive as a
// prop. All this component remembers is whether it is showing the form.
export default function GeneralInfo({ info, onSave }) {
  // With no name yet there is nothing to show, so start on the form.
  const [isEditing, setIsEditing] = useState(!info.name);

  if (isEditing) {
    return (
      <header className="cv-header">
        {/* The page keeps a main heading while the name is being edited. */}
        <h1 className="visually-hidden">{info.name || "Your CV"}</h1>
        <SectionForm
          legend="General information"
          fields={generalFields}
          initialValues={info}
          onSubmit={(values) => {
            onSave(values);
            setIsEditing(false);
          }}
          onCancel={info.name ? () => setIsEditing(false) : undefined}
        />
      </header>
    );
  }

  return (
    <header className="cv-header">
      <h1>{info.name}</h1>
      <p className="contact">
        <a href={`mailto:${info.email}`}>{info.email}</a>
        {info.phone && <span>{info.phone}</span>}
      </p>
      <button type="button" className="no-print" onClick={() => setIsEditing(true)}>
        Edit <span className="visually-hidden">general information</span>
      </button>
    </header>
  );
}
