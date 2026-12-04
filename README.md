# CV Builder

A page where you fill in your details and get a CV you can print. Built for [The Odin Project](https://www.theodinproject.com/lessons/node-path-react-new-cv-application)'s React course, the first React project.

![The CV Builder with a sample CV filled in](docs/screenshot.jpg)

**Live:** https://gtdae.github.io/cv-application/

## What it does

- Three sections: general information (name, email, phone), education (school, title of study, dates) and practical experience (company, position, responsibilities, dates).
- Each section has a Submit button that turns the inputs into plain text, and an Edit button that brings the inputs back with the current values in them.
- Education and experience hold as many entries as you like, each with its own Edit and Delete.
- Start blank, Load example and Print. Printing hides every button and prints only the CV.

The example person is made up. Nothing typed into the page is stored or sent anywhere.

## How it is built

- `src/App.jsx` holds the whole CV in one piece of state. Each section receives its part as a prop and a function to call with a new version.
- `src/components/SectionForm.jsx` is the one form every section uses. It keeps a draft in its own state while you type, so Cancel has nothing to undo.
- `src/components/EntrySection.jsx` is the list behaviour shared by education and experience.
- `src/data.js` lists the fields of each section. The forms are drawn from those lists.
- Styles are in `src/styles/`.

## Run it

```
npm install
npm run dev
npm test
```

25 tests with Vitest and React Testing Library.
