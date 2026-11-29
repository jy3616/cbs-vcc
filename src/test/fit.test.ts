import { describe, it, expect } from "vitest";
import { FIT_CATEGORIES, fitLabelFor, narrativeOutputSchema, parseFitOutput, scoreCategories, scoreRequirements, verifyMissingKeywords, verifyRequirements, type Requirement } from "@/lib/fit";
const req = (o: Partial<Requirement>): Requirement => ({ requirement: "x", source: "", importance: "must", verdict: "met", evidence: "", reasoning: "", ...o });
describe("fit scoring", () => {
  it("75+ is Strong fit", () => expect(fitLabelFor(75)).toBe("Strong fit"));
  it("60-74 is Good fit", () => expect(fitLabelFor(74)).toBe("Good fit"));
  it("50-59 is Moderate fit", () => expect(fitLabelFor(59)).toBe("Moderate fit"));
  it("under 50 is Stretch", () => expect(fitLabelFor(49)).toBe("Stretch"));
  it("must-haves weigh 3x nice-to-haves", () =>
    expect(scoreRequirements([req({ verdict: "met" }), req({ importance: "nice", verdict: "missing" })])).toBe(75));
  it("partial counts half", () => expect(scoreRequirements([req({ verdict: "partial" })])).toBe(50));
  it("evidence not in resume is downgraded to missing", () =>
    expect(verifyRequirements([req({ evidence: "led a Series B deal" })], "analyst at a bank").at(0)?.verdict).toBe("missing"));
  it("real resume quotes keep their verdict", () =>
    expect(verifyRequirements([req({ evidence: "analyst at a bank" })], "Analyst at a bank, 2 years").at(0)?.verdict).toBe("met"));
  it("scores all six categories without inventing unspecified requirements", () => {
    const scores = scoreCategories([req({ category: FIT_CATEGORIES[0], verdict: "partial" })]);
    expect(scores).toHaveLength(6);
    expect(scores[0]?.score).toBe(50);
    expect(scores[1]?.score).toBeNull();
  });
  it("only reports keywords stated in the posting and absent from the resume", () => {
    expect(verifyMissingKeywords(["valuation", "modeling", "Python", "AI"], "Valuation, modeling and AI experience", "Built financial modeling for retail" )).toEqual(["valuation", "AI"]);
  });
});

describe('fit response validation', () => {
  const result = { strengths: ['Financial analysis', 'Research', 'Communication'], gaps: [{ gap: 'VC experience', suggestion: 'Complete an investment thesis' }], resumeTips: ['Analyzed financial statements', 'Presented research findings'], behavioralQuestions: [], technicalQuestions: [], missingKeywords: [] };
  it('accepts three string strengths and named gaps', () => {
    expect(parseFitOutput(narrativeOutputSchema, result).strengths).toHaveLength(3);
  });
  it('rejects the reported object strengths and missing gaps without exposing validation details', () => {
    expect(() => parseFitOutput(narrativeOutputSchema, { ...result, strengths: [{ text: 'Analysis' }, { text: 'Research' }, { text: 'Communication' }], gaps: undefined })).toThrow('The fit check returned an incomplete result. Please try again.');
  });
});
