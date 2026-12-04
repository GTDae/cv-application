import { blankFor, checkPeriod, educationFields, formatMonth, formatPeriod } from "./data.js";

describe("data helpers", () => {
  it("formats a month input's value", () => {
    expect(formatMonth("2019-02")).toBe("Feb 2019");
    expect(formatMonth("2021-12")).toBe("Dec 2021");
  });

  it("gives an empty string for anything that is not a month", () => {
    for (const bad of ["", undefined, "2019", "2019-13", "last year"]) expect(formatMonth(bad)).toBe("");
  });

  it("writes a period, with Present when there is no end", () => {
    expect(formatPeriod("2019-02", "2021-11")).toBe("Feb 2019 to Nov 2021");
    expect(formatPeriod("2022-01", "")).toBe("Jan 2022 to Present");
  });

  it("refuses an end before the start", () => {
    expect(checkPeriod({ from: "2022-01", until: "2021-12" })).toMatch(/earlier/);
    expect(checkPeriod({ from: "2022-01", until: "2022-01" })).toBe("");
    expect(checkPeriod({ from: "2022-01", until: "" })).toBe("");
  });

  it("makes a blank entry with every field", () => {
    expect(blankFor(educationFields)).toEqual({ school: "", title: "", from: "", until: "" });
  });
});
