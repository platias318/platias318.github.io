import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { siteConfig, toPublicUrl } from "@/config/site";
import i18n, { LANGUAGE_STORAGE_KEY } from "@/i18n";
import el from "@/locales/el/translation.json";
import en from "@/locales/en/translation.json";

import { CvPreviewDialog } from "./CvPreviewDialog";

const resetLanguage = async () => {
  await i18n.changeLanguage("en");
  localStorage.removeItem(LANGUAGE_STORAGE_KEY);
};

const cvHref = toPublicUrl(siteConfig.cv.path);

describe("CvPreviewDialog", () => {
  beforeEach(resetLanguage);
  afterEach(resetLanguage);

  it("renders the preview title, PDF frame, notes, actions and closes on request", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    render(<CvPreviewDialog open onClose={onClose} />);

    const dialog = screen.getByRole("dialog", {
      name: en.CV.pdfDialogTitle,
    });

    expect(within(dialog).getByText(en.CV.eyebrow)).toBeInTheDocument();
    expect(
      within(dialog).getByRole("heading", {
        level: 2,
        name: en.CV.pdfDialogTitle,
      }),
    ).toBeInTheDocument();
    expect(
      within(dialog).getByText(en.CV.pdfDialogDescription),
    ).toBeInTheDocument();

    const frame = within(dialog).getByTitle(en.CV.pdfIframeTitle);

    expect(frame.tagName).toBe("IFRAME");
    expect(frame).toHaveAttribute("src", cvHref);
    expect(within(dialog).getByText(en.CV.originalNote)).toBeInTheDocument();
    expect(within(dialog).getByText(en.CV.pdfUnsupported)).toBeInTheDocument();

    const downloadLink = within(dialog).getByRole("link", {
      name: en.CV.downloadPdf,
    });

    expect(downloadLink).toHaveAttribute("href", cvHref);
    expect(downloadLink).toHaveAttribute(
      "download",
      siteConfig.cv.downloadFileName,
    );

    const openLink = within(dialog).getByRole("link", {
      name: en.CV.openInNewTab,
    });

    expect(openLink).toHaveAttribute("href", cvHref);
    expect(openLink).toHaveAttribute("target", "_blank");
    expect(openLink).toHaveAttribute("rel", "noopener noreferrer");

    await user.click(
      within(dialog).getByRole("button", { name: en.CV.closePreview }),
    );

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("renders the Greek dialog copy when Greek is selected", async () => {
    await i18n.changeLanguage("el");

    render(<CvPreviewDialog open onClose={vi.fn()} />);

    const dialog = screen.getByRole("dialog", {
      name: el.CV.pdfDialogTitle,
    });

    expect(within(dialog).getByText(el.CV.eyebrow)).toBeInTheDocument();
    expect(
      within(dialog).getByRole("heading", {
        level: 2,
        name: el.CV.pdfDialogTitle,
      }),
    ).toBeInTheDocument();
    expect(
      within(dialog).getByText(el.CV.pdfDialogDescription),
    ).toBeInTheDocument();
    expect(
      within(dialog).getByTitle(el.CV.pdfIframeTitle),
    ).toHaveAttribute("src", cvHref);
    expect(within(dialog).getByText(el.CV.originalNote)).toBeInTheDocument();
    expect(within(dialog).getByText(el.CV.pdfUnsupported)).toBeInTheDocument();
    expect(
      within(dialog).getByRole("link", { name: el.CV.downloadPdf }),
    ).toHaveAttribute("href", cvHref);
    expect(
      within(dialog).getByRole("link", { name: el.CV.openInNewTab }),
    ).toHaveAttribute("href", cvHref);
    expect(
      within(dialog).getByRole("button", { name: el.CV.closePreview }),
    ).toBeInTheDocument();
  });

  it("renders nothing when closed", () => {
    render(<CvPreviewDialog open={false} onClose={vi.fn()} />);

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.queryByTitle(en.CV.pdfIframeTitle)).not.toBeInTheDocument();
  });
});
