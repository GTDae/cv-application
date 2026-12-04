import { checkPeriod, educationFields, formatPeriod } from "../data.js";
import EntrySection from "./EntrySection.jsx";

export default function Education({ entries, onChange }) {
  return (
    <EntrySection
      title="Education"
      itemName="education"
      fields={educationFields}
      entries={entries}
      onChange={onChange}
      validate={checkPeriod}
      nameOf={(entry) => `${entry.title} at ${entry.school}`}
      renderEntry={(entry) => (
        <>
          <h3>{entry.title}</h3>
          <p className="where">{entry.school}</p>
          <p className="when">{formatPeriod(entry.from, entry.until)}</p>
        </>
      )}
    />
  );
}
