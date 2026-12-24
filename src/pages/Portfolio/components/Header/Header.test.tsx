import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import i18n, { LANGUAGE_STORAGE_KEY } from "@/i18n";
import en from "@/locales/en/translation.json";

import { Header } from "./Header";

const resetLanguage = async () => {
  await i18n.changeLanguage("en");
  localStorage.removeItem(LANGUAGE_STORAGE_KEY);
};

describe("Header", () => {
  beforeEach(resetLanguage);
  afterEach(resetLanguage);

  it("renders the brand, desktop navigation and CV download", () => {
    render(<Header />);

    const header = screen.getByRole("banner");

    expect(
      within(header).getByRole("link", { name: en.Nav.home }),
    ).toHaveAttribute("href", "#top");
    expect(within(header).getByText("KP")).toBeInTheDocument();

    const navigation = within(header).getByRole("navigation", {
      name: en.Nav.label,
      hidden: true,
    });
    const links = within(navigation).getAllByRole("link", { hidden: true });

    expect(
      links.map((link) => [link.textContent, link.getAttribute("href")]),
    ).toEqual([
      [en.Nav.work, "#work"],
      [en.Nav.about, "#about"],
      [en.Nav.cv, "#cv"],
      [en.Nav.contact, "#contact"],
    ]);

    const download = within(header).getByRole("link", {
      name: en.Nav.downloadCv,
      hidden: true,
    });

    expect(download).toHaveAttribute("href", "/cv/Konstantinos-Platias-CV.pdf");
    expect(download).toHaveAttribute(
      "download",
      "Konstantinos Platias CV.pdf",
    );
  });

  it("opens the mobile navigation and closes it after choosing a link", async () => {
    const user = userEvent.setup();
    render(<Header />);

    const menuButton = screen.getByRole("button", {
      name: en.Nav.openMenu,
    });

    expect(menuButton).toHaveAttribute("aria-expanded", "false");

    await user.click(menuButton);

    const dialog = await screen.findByRole("dialog", {
      name: en.Nav.label,
    });

    expect(menuButton).toHaveAttribute("aria-expanded", "true");

    const drawerNavigation = within(dialog).getByRole("navigation", {
      name: en.Nav.label,
    });
    const drawerLinks = within(drawerNavigation).getAllByRole("link");

    expect(drawerLinks.map((link) => link.getAttribute("href"))).toEqual([
      "#work",
      "#about",
      "#cv",
      "#contact",
    ]);

    const drawerDownload = within(dialog).getByRole("link", {
      name: en.Nav.downloadCv,
    });

    expect(drawerDownload).toHaveAttribute(
      "href",
      "/cv/Konstantinos-Platias-CV.pdf",
    );
    expect(drawerDownload).toHaveAttribute(
      "download",
      "Konstantinos Platias CV.pdf",
    );

    await user.click(within(dialog).getByRole("link", { name: en.Nav.about }));

    await waitFor(() => {
      expect(
        screen.queryByRole("dialog", { name: en.Nav.label }),
      ).not.toBeInTheDocument();
    });

    expect(menuButton).toHaveAttribute("aria-expanded", "false");
  });

  it("closes the mobile navigation with its close button", async () => {
    const user = userEvent.setup();
    render(<Header />);

    await user.click(
      screen.getByRole("button", { name: en.Nav.openMenu }),
    );

    const dialog = await screen.findByRole("dialog", {
      name: en.Nav.label,
    });

    await user.click(
      within(dialog).getByRole("button", { name: en.Nav.closeMenu }),
    );

    await waitFor(() => {
      expect(
        screen.queryByRole("dialog", { name: en.Nav.label }),
      ).not.toBeInTheDocument();
    });
  });
});
