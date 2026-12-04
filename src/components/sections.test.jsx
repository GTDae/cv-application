import { useState } from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Education from "./Education.jsx";
import Experience from "./Experience.jsx";
import { exampleCv } from "../data.js";

function Harness({ Section, start }) {
  const [entries, setEntries] = useState(start);
  return <Section entries={entries} onChange={setEntries} />;
}

// userEvent cannot type into a month input in jsdom, so set it directly.
const setMonth = (label, value) => fireEvent.change(screen.getByLabelText(label), { target: { value } });
const entries = () => screen.queryAllByRole("article");

describe("Education", () => {
  it("shows each entry as text", () => {
    render(<Harness Section={Education} start={exampleCv.education} />);
    const [entry] = entries();
    expect(within(entry).getByRole("heading", { level: 3 })).toHaveTextContent("BSc Computer Science");
    expect(entry).toHaveTextContent("Example University");
    expect(entry).toHaveTextContent("Feb 2019 to Nov 2021");
  });

  it("adds an entry through the form", async () => {
    render(<Harness Section={Education} start={[]} />);
    expect(screen.getByText("Nothing here yet.")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Add education" }));
    await userEvent.type(screen.getByLabelText(/School name/), "Stellenbosch High");
    await userEvent.type(screen.getByLabelText(/Title of study/), "Matric");
    setMonth(/From/, "2014-01");
    setMonth(/Until/, "2018-12");
    await userEvent.click(screen.getByRole("button", { name: "Submit" }));

    expect(entries()).toHaveLength(1);
    expect(entries()[0]).toHaveTextContent("Matric");
    expect(entries()[0]).toHaveTextContent("Jan 2014 to Dec 2018");
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Add education" })).toBeInTheDocument();
  });

  it("edits one entry, with its values back in the inputs, and leaves the other alone", async () => {
    const two = [...exampleCv.education, { id: "b", school: "Other School", title: "Diploma", from: "2015-01", until: "" }];
    render(<Harness Section={Education} start={two} />);
    await userEvent.click(screen.getByRole("button", { name: "Edit Diploma at Other School" }));
    const title = screen.getByLabelText(/Title of study/);
    expect(title).toHaveValue("Diploma");
    expect(screen.getByLabelText(/From/)).toHaveValue("2015-01");
    await userEvent.clear(title);
    await userEvent.type(title, "Higher Diploma");
    await userEvent.click(screen.getByRole("button", { name: "Submit" }));

    expect(entries().map((e) => within(e).getByRole("heading").textContent)).toEqual([
      "BSc Computer Science",
      "Higher Diploma",
    ]);
    expect(entries()[1]).toHaveTextContent("Jan 2015 to Present");
  });

  it("refuses an end date before the start date and says why", async () => {
    render(<Harness Section={Education} start={exampleCv.education} />);
    await userEvent.click(screen.getByRole("button", { name: /^Edit/ }));
    setMonth(/Until/, "2018-01");
    await userEvent.click(screen.getByRole("button", { name: "Submit" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Until cannot be earlier than From.");
    expect(screen.getByLabelText(/Until/)).toBeInTheDocument();
  });

  it("cancels an edit and an add without changing anything", async () => {
    render(<Harness Section={Education} start={exampleCv.education} />);
    await userEvent.click(screen.getByRole("button", { name: /^Edit/ }));
    await userEvent.type(screen.getByLabelText(/School name/), " CHANGED");
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(entries()[0]).toHaveTextContent("Example University");
    expect(entries()[0]).not.toHaveTextContent("CHANGED");

    await userEvent.click(screen.getByRole("button", { name: "Add education" }));
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(entries()).toHaveLength(1);
  });

  it("deletes an entry", async () => {
    render(<Harness Section={Education} start={exampleCv.education} />);
    await userEvent.click(screen.getByRole("button", { name: /^Delete/ }));
    expect(entries()).toHaveLength(0);
    expect(screen.getByText("Nothing here yet.")).toBeInTheDocument();
  });
});

describe("Experience", () => {
  it("shows responsibilities as a list, one per line", () => {
    render(<Harness Section={Experience} start={exampleCv.experience} />);
    const [entry] = entries();
    expect(within(entry).getByRole("heading")).toHaveTextContent("Junior Web Developer");
    expect(entry).toHaveTextContent("Sample Web Studio");
    expect(entry).toHaveTextContent("Jan 2022 to Present");
    expect(within(entry).getAllByRole("listitem")).toHaveLength(3);
  });

  it("adds a job, dropping blank lines from the responsibilities", async () => {
    render(<Harness Section={Experience} start={[]} />);
    await userEvent.click(screen.getByRole("button", { name: "Add experience" }));
    await userEvent.type(screen.getByLabelText(/Company name/), "Braai Co");
    await userEvent.type(screen.getByLabelText(/Position title/), "Grill Master");
    await userEvent.type(screen.getByLabelText(/Main responsibilities/), "Lit the fire{Enter}{Enter}  Turned the chops  ");
    setMonth(/From/, "2020-03");
    await userEvent.click(screen.getByRole("button", { name: "Submit" }));

    const [entry] = entries();
    expect(within(entry).getAllByRole("listitem").map((li) => li.textContent)).toEqual([
      "Lit the fire",
      "Turned the chops",
    ]);
    expect(entry).toHaveTextContent("Mar 2020 to Present");
  });

  it("shows no list when there are no responsibilities", () => {
    render(<Harness Section={Experience} start={[{ ...exampleCv.experience[0], responsibilities: "" }]} />);
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
  });
});
