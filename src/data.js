// What each section asks for. The forms are drawn from these lists, so
// adding a field means adding one line here.
export const generalFields = [
  { name: "name", label: "Full name", required: true, autoComplete: "name" },
  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
  { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel" },
];

export const educationFields = [
  { name: "school", label: "School name", required: true },
  { name: "title", label: "Title of study", required: true },
  { name: "from", label: "From", type: "month", required: true },
  { name: "until", label: "Until", type: "month", hint: "Leave empty if you are still studying." },
];

export const experienceFields = [
  { name: "company", label: "Company name", required: true },
  { name: "position", label: "Position title", required: true },
  {
    name: "responsibilities",
    label: "Main responsibilities",
    multiline: true,
    hint: "One per line.",
  },
  { name: "from", label: "From", type: "month", required: true },
  { name: "until", label: "Until", type: "month", hint: "Leave empty if you still work there." },
];

// An object with every field of a section set to an empty string.
export const blankFor = (fields) => Object.fromEntries(fields.map((field) => [field.name, ""]));

export const blankCv = {
  general: blankFor(generalFields),
  education: [],
  experience: [],
};

// A made up person, so the page shows what a finished CV looks like.
export const exampleCv = {
  general: { name: "Jordan Sample", email: "jordan@example.com", phone: "021 555 0142" },
  education: [
    {
      id: "example-education-1",
      school: "Example University",
      title: "BSc Computer Science",
      from: "2019-02",
      until: "2021-11",
    },
  ],
  experience: [
    {
      id: "example-experience-1",
      company: "Sample Web Studio",
      position: "Junior Web Developer",
      responsibilities:
        "Built and maintained client websites\nFixed accessibility problems found in audits\nWrote tests for the booking system",
      from: "2022-01",
      until: "",
    },
  ],
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "2019-02" becomes "Feb 2019". Month inputs give their value in that form.
export function formatMonth(value) {
  const match = /^(\d{4})-(\d{2})$/.exec(value ?? "");
  if (!match) return "";
  const month = MONTHS[Number(match[2]) - 1];
  return month ? `${month} ${match[1]}` : "";
}

// "Feb 2019 to Nov 2021", or "Jan 2022 to Present" with no end date.
export function formatPeriod(from, until) {
  return `${formatMonth(from)} to ${formatMonth(until) || "Present"}`;
}

// Shared by education and experience. "YYYY-MM" strings sort like dates.
export function checkPeriod({ from, until }) {
  return until && from && until < from ? "Until cannot be earlier than From." : "";
}
