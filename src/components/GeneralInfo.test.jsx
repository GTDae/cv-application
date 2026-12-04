import { useState } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import GeneralInfo from "./GeneralInfo.jsx";

// A small parent that holds the info, the way App does.
function Harness({ start, onSave = () => {} }) {
  const [info, setInfo] = useState(start);
  return (
    <GeneralInfo
      info={info}
      onSave={(values) => {
        onSave(values);
        setInfo(values);
      }}
    />
  );
}

const filled = { name: "Jordan Sample", email: "jordan@example.com", phone: "021 555 0142" };
const blank = { name: "", email: "", phone: "" };

describe("GeneralInfo", () => {
  it("shows the details as text, not inputs", () => {
    render(<Harness start={filled} />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Jordan Sample");
    expect(screen.getByRole("link", { name: "jordan@example.com" })).toHaveAttribute(
      "href",
      "mailto:jordan@example.com",
    );
    expect(screen.getByText("021 555 0142")).toBeInTheDocument();
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
  });

  it("Edit brings the inputs back holding the current values", async () => {
    render(<Harness start={filled} />);
    await userEvent.click(screen.getByRole("button", { name: /Edit/ }));
    expect(screen.getByLabelText(/Full name/)).toHaveValue("Jordan Sample");
    expect(screen.getByLabelText(/Email/)).toHaveValue("jordan@example.com");
    expect(screen.getByLabelText(/Phone number/)).toHaveValue("021 555 0142");
  });

  it("Submit saves the edit and shows it as text again", async () => {
    const onSave = vi.fn();
    render(<Harness start={filled} onSave={onSave} />);
    await userEvent.click(screen.getByRole("button", { name: /Edit/ }));
    const name = screen.getByLabelText(/Full name/);
    await userEvent.clear(name);
    await userEvent.type(name, "  Jordan Q. Sample ");
    await userEvent.click(screen.getByRole("button", { name: "Submit" }));

    expect(onSave).toHaveBeenCalledWith({ ...filled, name: "Jordan Q. Sample" });
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Jordan Q. Sample");
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
  });

  it("Cancel throws the draft away", async () => {
    const onSave = vi.fn();
    render(<Harness start={filled} onSave={onSave} />);
    await userEvent.click(screen.getByRole("button", { name: /Edit/ }));
    await userEvent.type(screen.getByLabelText(/Full name/), " CHANGED");
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onSave).not.toHaveBeenCalled();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Jordan Sample");
  });

  it("starts on the form when there is no name, with nothing to cancel back to", () => {
    render(<Harness start={blank} />);
    expect(screen.getByLabelText(/Full name/)).toHaveValue("");
    expect(screen.queryByRole("button", { name: "Cancel" })).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Your CV");
  });

  it("will not submit without the required fields", async () => {
    const onSave = vi.fn();
    render(<Harness start={blank} onSave={onSave} />);
    await userEvent.click(screen.getByRole("button", { name: "Submit" }));
    expect(onSave).not.toHaveBeenCalled();
    expect(screen.getByLabelText(/Full name/)).toBeInvalid();
  });

  it("leaves the phone number out when it is empty", async () => {
    render(<Harness start={{ ...filled, phone: "" }} />);
    expect(document.querySelector(".contact").children).toHaveLength(1);
  });
});
