import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import en from "@/locales/en/translation.json";

import { PortfolioPage } from "./PortfolioPage";

describe("PortfolioPage", () => {
  it("renders the header, main landmark and footer", () => {
    render(<PortfolioPage />);

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(
      screen.getByRole("main", { name: "Portfolio" }),
    ).toHaveAttribute("id", "main-content");
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });

  it("provides a skip link to the main content and a top anchor for the brand", () => {
    const { container } = render(<PortfolioPage />);
    const skipLink = screen.getByRole("link", {
      name: en.Nav.skipToContent,
    });

    expect(skipLink).toHaveAttribute("href", "#main-content");
    expect(container.querySelector("#top")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: en.Nav.home })).toHaveAttribute(
      "href",
      "#top",
    );
  });
});
