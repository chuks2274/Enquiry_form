import { render, screen } from "@testing-library/react";
import App from "./App";

describe("App Component", () => {
  test("renders the Business Enquiry Form", () => {
    render(<App />);

    expect(
      screen.getByText("Business Enquiry Form")
    ).toBeInTheDocument();
  });

  test("renders the submit button", () => {
    render(<App />);

    expect(
      screen.getByRole("button", {
        name: "Submit Enquiry",
      })
    ).toBeInTheDocument();
  });

  test("renders required form fields", () => {
    render(<App />);

    expect(
      screen.getByLabelText(/First Name/i)
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText(/Last Name/i)
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText(/Email/i)
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText(/Phone Number/i)
    ).toBeInTheDocument();
  });
});