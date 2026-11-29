import { z } from "zod";
import type { Job } from "@/data/jobs";

/** Pass 1: requirement-by-requirement matrix. */
export const FIT_CATEGORIES = ["Investment & financial analysis", "Sector expertise", "Operating / startup experience", "Network, sourcing & deal flow", "Communication & thought leadership", "Education & credentials"] as const;
export const matrixSchema = z.object({
  requirements: z.array(
    z.object({
      requirement: z.string(),
      source: z.string(), // short quote from the posting
      importance: z.enum(["must", "nice"]),
      verdict: z.enum(["met", "partial", "missing"]),
      evidence: z.string(), // exact quote from the resume, or "" if none
      reasoning: z.string(),
      category: z.enum(FIT_CATEGORIES).optional(),
    }),
  ),
});
export type Requirement = z.infer<typeof matrixSchema>["requirements"][number];

/** Pass 2: narrative written from the verified matrix. */
const qa = z.object({ question: z.string(), tip: z.string() });
export const narrativeSchema = z.object({
  strengths: z.array(z.string()).length(3),
  gaps: z.array(z.object({ gap: z.string(), suggestion: z.string() })),
  resumeTips: z.array(z.string()).min(2).max(3),
  behavioralQuestions: z.array(qa),
  technicalQuestions: z.array(qa),
  missingKeywords: z.array(z.string()).max(15).optional(),
});

// Wire schemas require every key so strict structured output cannot rename or omit fields.
export const matrixOutputSchema = matrixSchema.extend({
  requirements: z.array(matrixSchema.shape.requirements.element.extend({ category: z.enum(FIT_CATEGORIES) })),
});
export const narrativeOutputSchema = narrativeSchema.extend({ missingKeywords: z.array(z.string()).max(15) });
export function parseFitOutput<T>(schema: z.ZodType<T>, value: unknown): T {
  const result = schema.safeParse(value);
  if (!result.success) throw new Error('The fit check returned an incomplete result. Please try again.');
  return result.data;
}

export type FitResult = z.infer<typeof narrativeSchema> & {
  fitScore: number;
  fitLabel: string;
  requirements?: Requirement[];
  categoryScores?: { category: string; score: number | null }[];
};

export function fitLabelFor(score: number): "Strong fit" | "Good fit" | "Moderate fit" | "Stretch" {
  return score >= 75 ? "Strong fit" : score >= 60 ? "Good fit" : score >= 50 ? "Moderate fit" : "Stretch";
}

export function scoreCategories(requirements: Requirement[]) {
  return FIT_CATEGORIES.map(category => {
    const rows = requirements.filter(r => r.category === category);
    return { category, score: rows.length ? scoreRequirements(rows) : null };
  });
}

export function verifyMissingKeywords(keywords: string[], posting: string, resume: string) {
  const contains = (text: string, word: string) => (` ${norm(text)} `).includes(` ${norm(word)} `);
  return [...new Set(keywords)].filter(word => norm(word).length > 1 && contains(posting, word) && !contains(resume, word));
}

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

/** A "met"/"partial" verdict only counts when its evidence really appears in the resume. */
export function verifyRequirements(reqs: Requirement[], resume: string): Requirement[] {
  const r = norm(resume);
  return reqs.map((q) => {
    const ev = norm(q.evidence);
    if (q.verdict !== "missing" && (ev.length < 8 || !r.includes(ev))) {
      return { ...q, verdict: "missing", evidence: "", reasoning: `${q.reasoning} (Downgraded: the cited evidence is not in the resume.)` };
    }
    return q;
  });
}

/** Score = weighted coverage. Must-haves weigh 3, nice-to-haves 1; met = 1, partial = 0.5. */
export function scoreRequirements(reqs: Requirement[]): number {
  if (!reqs.length) return 0;
  let got = 0, total = 0;
  for (const q of reqs) {
    const w = q.importance === "must" ? 3 : 1;
    total += w;
    got += w * (q.verdict === "met" ? 1 : q.verdict === "partial" ? 0.5 : 0);
  }
  return Math.round((got / total) * 100);
}

export function jobSlug(j: Pick<Job, "firm" | "title" | "url">) {
  const base = `${j.firm} ${j.title}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
  let h = 0;
  for (const c of j.url) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return `${base}-${h.toString(36)}`;
}
