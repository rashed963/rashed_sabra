import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "../features/i18n/LanguageProvider";
import { getCopy } from "../features/copy";
import Index from "./Index";

describe("purchase decision example", () => {
  it.each(["en", "ar"] as const)("shows each recommendation in %s", (language) => {
    const { landing } = getCopy(language);
    render(<MemoryRouter initialEntries={[language === "en" ? "/en" : "/"]}><LanguageProvider><Index /></LanguageProvider></MemoryRouter>);
    expect(screen.getByText(landing.cases[0].reason)).toBeVisible();
    for (const item of landing.cases) {
      const button = screen.getByRole("button", { name: item.label });
      fireEvent.click(button);
      expect(screen.getAllByRole("button", { pressed: true })).toEqual([button]);
      expect(screen.getByText(item.action)).toBeVisible();
      expect(screen.getByText(item.reason)).toBeVisible();
    }
  });
});
