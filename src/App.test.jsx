import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App.jsx";

describe("App", () => {
  it("opens on the example CV with all three sections", () => {
    render(<App />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Jordan Sample");
    expect(screen.getByRole("heading", { name: "Education" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Practical experience" })).toBeInTheDocument();
    expect(screen.getAllByRole("article")).toHaveLength(2);
  });

  it("editing one section leaves the others as they were", async () => {
    render(<App />);
    await userEvent.click(screen.getByRole("button", { name: "Edit general information" }));
    const name = screen.getByLabelText(/Full name/);
    await userEvent.clear(name);
    await userEvent.type(name, "Alex Demo");
    await userEvent.click(screen.getByRole("button", { name: "Submit" }));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Alex Demo");
    expect(screen.getAllByRole("article")).toHaveLength(2);
  });

  it("Start blank empties everything and closes any open form", async () => {
    render(<App />);
    await userEvent.click(screen.getByRole("button", { name: "Add education" }));
    await userEvent.type(screen.getByLabelText(/School name/), "Half typed");
    await userEvent.click(screen.getByRole("button", { name: "Start blank" }));

    expect(screen.queryByRole("article")).not.toBeInTheDocument();
    expect(screen.queryByLabelText(/School name/)).not.toBeInTheDocument();
    expect(screen.getByLabelText(/Full name/)).toHaveValue("");

    await userEvent.click(screen.getByRole("button", { name: "Load example" }));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Jordan Sample");
  });

  it("Print asks the browser to print", async () => {
    const print = vi.spyOn(window, "print").mockImplementation(() => {});
    render(<App />);
    await userEvent.click(screen.getByRole("button", { name: "Print" }));
    expect(print).toHaveBeenCalledTimes(1);
    print.mockRestore();
  });
});
