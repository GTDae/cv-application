import { checkPeriod, experienceFields, formatPeriod } from "../data.js";
import EntrySection from "./EntrySection.jsx";

// The textarea holds one responsibility per line. Blank lines are dropped.
const linesOf = (text) =>
  text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

export default function Experience({ entries, onChange }) {
  return (
    <EntrySection
      title="Practical experience"
      itemName="experience"
      fields={experienceFields}
      entries={entries}
      onChange={onChange}
      validate={checkPeriod}
      nameOf={(entry) => `${entry.position} at ${entry.company}`}
      renderEntry={(entry) => {
        const lines = linesOf(entry.responsibilities);
        return (
          <>
            <h3>{entry.position}</h3>
            <p className="where">{entry.company}</p>
            <p className="when">{formatPeriod(entry.from, entry.until)}</p>
            {lines.length > 0 && (
              <ul>
                {/* The index is a safe key here: the list is rebuilt whole
                    from the text and its items hold no state. */}
                {lines.map((line, index) => (
                  <li key={index}>{line}</li>
                ))}
              </ul>
            )}
          </>
        );
      }}
    />
  );
}
