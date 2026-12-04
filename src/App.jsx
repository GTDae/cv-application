import { useState } from "react";
import { blankCv, exampleCv } from "./data.js";
import GeneralInfo from "./components/GeneralInfo.jsx";
import Education from "./components/Education.jsx";
import Experience from "./components/Experience.jsx";
import "./styles/App.css";
import "./styles/cv.css";

// App owns the whole CV in one piece of state. Each section gets its slice
// as a prop, and a function to call when that slice should change.
export default function App() {
  const [cv, setCv] = useState(exampleCv);
  // Changing a component's key makes React build it afresh. Bumping this
  // closes any half filled forms when the whole CV is swapped.
  const [sheetKey, setSheetKey] = useState(0);

  const replaceCv = (nextCv) => {
    setCv(nextCv);
    setSheetKey(sheetKey + 1);
  };

  return (
    <>
      <header className="toolbar no-print">
        <p className="app-name">CV Builder</p>
        <div className="toolbar-actions">
          <button type="button" onClick={() => replaceCv(blankCv)}>
            Start blank
          </button>
          <button type="button" onClick={() => replaceCv(exampleCv)}>
            Load example
          </button>
          <button type="button" className="primary" onClick={() => window.print()}>
            Print
          </button>
        </div>
      </header>

      <main className="sheet" key={sheetKey}>
        <GeneralInfo info={cv.general} onSave={(general) => setCv({ ...cv, general })} />
        <Education
          entries={cv.education}
          onChange={(education) => setCv({ ...cv, education })}
        />
        <Experience
          entries={cv.experience}
          onChange={(experience) => setCv({ ...cv, experience })}
        />
      </main>

      <footer className="credit no-print">
        <p>
          Built by GTDae for <a href="https://www.theodinproject.com/">The Odin Project</a>. The
          example person is made up. Nothing you type leaves this page.
        </p>
      </footer>
    </>
  );
}
