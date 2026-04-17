import { describe, expect, it } from "vitest";
import { thesis } from "./morphofeed";

describe("site content", () => {
  it("exports non-empty thesis copy", () => {
    expect(thesis.structural.length).toBeGreaterThan(0);
    expect(thesis.finalAnswer.length).toBeGreaterThan(0);
  });
});
