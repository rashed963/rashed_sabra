import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "../features/i18n/LanguageProvider";
import { getCopy } from "../features/copy";
import Index from "./Index";

function openLab(language: "en" | "ar") {
  const { landing } = getCopy(language);
  render(<MemoryRouter initialEntries={[language === "en" ? "/en" : "/"]}>
    <LanguageProvider><Index /></LanguageProvider>
  </MemoryRouter>);
  fireEvent.click(screen.getByText(landing.primary));
  return landing.lab;
}

const click = (name: string) => fireEvent.click(screen.getByText(name));

describe("Decision Lab", () => {
  it.each([0, 1, 2, 3])("branches from first choice %i", index => {
    const lab = openLab("en");
    expect(screen.getByText(lab.reveal)).toBeDisabled();
    click(lab.rounds[0].choices[index][0]);
    expect(screen.queryByText(lab.result)).toBeNull();
    click(lab.reveal);
    click(lab.next);
    expect(screen.getByText(lab.branches[index])).toBeVisible();
    click(lab.previous);
    click(lab.previous);
    expect(screen.getAllByRole("radio")[index]).toBeChecked();
  });

  it.each(["en", "ar"] as const)("combines interventions and resets the summary in %s", language => {
    const lab = openLab(language);
    click(lab.rounds[0].choices[1][0]);
    click(lab.reveal);
    click(lab.next);
    const checks = screen.getAllByRole("checkbox");
    fireEvent.click(checks[3]);
    fireEvent.click(checks[1]);
    expect(checks[0]).toBeDisabled();
    click(lab.reveal);
    expect(screen.getByText(lab.pairs["13"])).toBeVisible();
    click(lab.next);
    click(lab.rounds[2].choices[2][0]);
    click(lab.reveal);
    click(lab.finish);
    expect(screen.getByText(lab.closing)).toBeVisible();
    expect(screen.getByText(lab.rounds[2].choices[2][3])).toBeVisible();
    fireEvent.click(screen.getAllByText(lab.restart)[0]);
    expect(screen.queryByText(lab.summary)).toBeNull();
    expect(screen.getByText(lab.reveal)).toBeDisabled();
  });
});
