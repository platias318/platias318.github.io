import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { PortfolioPage } from "./PortfolioPage";

describe("PortfolioPage", () => {
  it("renders the main portfolio landmark", () => {
    render(<PortfolioPage />);

    expect(
      screen.getByRole("main", { name: "Portfolio" }),
    ).toBeInTheDocument();
  });
});
