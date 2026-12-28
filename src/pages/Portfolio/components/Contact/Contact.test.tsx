import { render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { siteConfig } from "@/config/site";
import i18n, { LANGUAGE_STORAGE_KEY } from "@/i18n";
import el from "@/locales/el/translation.json";
import en from "@/locales/en/translation.json";

import { Contact } from "./Contact";

const resetLanguage = async () => {
  await i18n.changeLanguage("en");
  localStorage.removeItem(LANGUAGE_STORAGE_KEY);
};

describe("Contact", () => {
  beforeEach(resetLanguage);
  afterEach(resetLanguage);

  it("renders the contact copy, email CTA and external profiles in English", () => {
    render(<Contact />);

    const region = screen.getByRole("region", { name: en.Contact.title });

    expect(region).toHaveAttribute("id", "contact");
    expect(within(region).getByText(en.Contact.eyebrow)).toBeInTheDocument();
    expect(
      within(region).getByRole("heading", {
        level: 2,
        name: en.Contact.title,
      }),
    ).toBeInTheDocument();
    expect(within(region).getByText(en.Contact.description)).toBeInTheDocument();

    const emailLink = within(region).getByRole("link", {
      name: `${en.Contact.sendEmail}: ${siteConfig.email}`,
    });

    expect(emailLink).toHaveAttribute("href", `mailto:${siteConfig.email}`);
    expect(emailLink).not.toHaveAttribute("target");
    expect(within(emailLink).getByText(en.Contact.emailLabel)).toBeInTheDocument();
    expect(within(emailLink).getByText(siteConfig.email)).toBeInTheDocument();
    expect(
      within(emailLink).getByText(en.Contact.sendEmail),
    ).toBeInTheDocument();

    const linkedinLink = within(region).getByRole("link", {
      name: en.Contact.opensInNewTab.replace(
        "{{label}}",
        en.Contact.connectLinkedin,
      ),
    });

    expect(linkedinLink).toHaveAttribute("href", siteConfig.linkedin);
    expect(linkedinLink).toHaveAttribute("target", "_blank");
    expect(linkedinLink).toHaveAttribute("rel", "noopener noreferrer");
    expect(
      within(linkedinLink).getByText(en.Contact.linkedinLabel),
    ).toBeInTheDocument();
    expect(
      within(linkedinLink).getByText(siteConfig.name),
    ).toBeInTheDocument();
    expect(
      within(linkedinLink).getByText(en.Contact.connectLinkedin),
    ).toBeInTheDocument();

    const githubLink = within(region).getByRole("link", {
      name: en.Contact.opensInNewTab.replace(
        "{{label}}",
        en.Contact.viewGithub,
      ),
    });

    expect(githubLink).toHaveAttribute("href", siteConfig.github);
    expect(githubLink).toHaveAttribute("target", "_blank");
    expect(githubLink).toHaveAttribute("rel", "noopener noreferrer");
    expect(
      within(githubLink).getByText(en.Contact.githubLabel),
    ).toBeInTheDocument();
    expect(
      within(githubLink).getByText(siteConfig.githubHandle),
    ).toBeInTheDocument();
    expect(
      within(githubLink).getByText(en.Contact.viewGithub),
    ).toBeInTheDocument();

    expect(region.textContent).not.toContain(siteConfig.phone.display);
    expect(region.querySelector("form")).toBeNull();
    expect(within(region).queryByRole("textbox")).not.toBeInTheDocument();
  });

  it("renders the Greek contact copy and action labels", async () => {
    await i18n.changeLanguage("el");

    render(<Contact />);

    const region = screen.getByRole("region", { name: el.Contact.title });

    expect(within(region).getByText(el.Contact.eyebrow)).toBeInTheDocument();
    expect(
      within(region).getByRole("heading", {
        level: 2,
        name: el.Contact.title,
      }),
    ).toBeInTheDocument();
    expect(within(region).getByText(el.Contact.description)).toBeInTheDocument();

    const emailLink = within(region).getByRole("link", {
      name: `${el.Contact.sendEmail}: ${siteConfig.email}`,
    });

    expect(emailLink).toHaveAttribute("href", `mailto:${siteConfig.email}`);
    expect(within(emailLink).getByText(el.Contact.emailLabel)).toBeInTheDocument();
    expect(
      within(emailLink).getByText(el.Contact.sendEmail),
    ).toBeInTheDocument();

    const linkedinLink = within(region).getByRole("link", {
      name: el.Contact.opensInNewTab.replace(
        "{{label}}",
        el.Contact.connectLinkedin,
      ),
    });

    expect(linkedinLink).toHaveAttribute("href", siteConfig.linkedin);
    expect(linkedinLink).toHaveAttribute("target", "_blank");
    expect(linkedinLink).toHaveAttribute("rel", "noopener noreferrer");
    expect(
      within(linkedinLink).getByText(el.Contact.linkedinLabel),
    ).toBeInTheDocument();
    expect(
      within(linkedinLink).getByText(el.Contact.connectLinkedin),
    ).toBeInTheDocument();

    const githubLink = within(region).getByRole("link", {
      name: el.Contact.opensInNewTab.replace(
        "{{label}}",
        el.Contact.viewGithub,
      ),
    });

    expect(githubLink).toHaveAttribute("href", siteConfig.github);
    expect(githubLink).toHaveAttribute("target", "_blank");
    expect(githubLink).toHaveAttribute("rel", "noopener noreferrer");
    expect(
      within(githubLink).getByText(el.Contact.githubLabel),
    ).toBeInTheDocument();
    expect(
      within(githubLink).getByText(el.Contact.viewGithub),
    ).toBeInTheDocument();

    expect(region.textContent).not.toContain(siteConfig.phone.display);
  });
});
