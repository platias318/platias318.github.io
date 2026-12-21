import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ThemedApp } from "./ThemedApp";

describe("ThemedApp", () => {
  it("renders the portfolio inside the MUI theme shell", () => {
    render(<ThemedApp />);

    expect(
      screen.getByRole("main", { name: "Portfolio" }),
    ).toBeInTheDocument();
  });
});
