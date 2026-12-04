import { useState } from "react";
import SectionForm from "./SectionForm.jsx";
import { blankFor } from "../data.js";

// A section that holds a list of entries: education or experience.
// The list lives in App. This component remembers one thing: which entry is
// being edited. null means none, "new" means the form for a new entry.
export default function EntrySection({
  title,
  itemName,
  fields,
  entries,
  onChange,
  validate,
  nameOf,
  renderEntry,
}) {
  const [editingId, setEditingId] = useState(null);

  const addEntry = (values) => {
    onChange([...entries, { ...values, id: crypto.randomUUID() }]);
    setEditingId(null);
  };

  const updateEntry = (values) => {
    onChange(entries.map((entry) => (entry.id === editingId ? { ...values, id: entry.id } : entry)));
    setEditingId(null);
  };

  const deleteEntry = (id) => {
    onChange(entries.filter((entry) => entry.id !== id));
  };

  return (
    <section className="cv-section">
      <h2>{title}</h2>

      {entries.length === 0 && editingId !== "new" && (
        <p className="empty no-print">Nothing here yet.</p>
      )}

      {entries.map((entry) =>
        entry.id === editingId ? (
          <SectionForm
            key={entry.id}
            legend={`Edit ${itemName}`}
            fields={fields}
            initialValues={entry}
            validate={validate}
            onSubmit={updateEntry}
            onCancel={() => setEditingId(null)}
          />
        ) : (
          <article key={entry.id} className="entry">
            {renderEntry(entry)}
            <div className="entry-actions no-print">
              <button type="button" onClick={() => setEditingId(entry.id)}>
                Edit <span className="visually-hidden">{nameOf(entry)}</span>
              </button>
              <button type="button" className="danger" onClick={() => deleteEntry(entry.id)}>
                Delete <span className="visually-hidden">{nameOf(entry)}</span>
              </button>
            </div>
          </article>
        ),
      )}

      {editingId === "new" ? (
        <SectionForm
          legend={`Add ${itemName}`}
          fields={fields}
          initialValues={blankFor(fields)}
          validate={validate}
          onSubmit={addEntry}
          onCancel={() => setEditingId(null)}
        />
      ) : (
        <button type="button" className="add no-print" onClick={() => setEditingId("new")}>
          Add {itemName}
        </button>
      )}
    </section>
  );
}
