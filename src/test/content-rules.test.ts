import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { projects, projectWork, activityExperiences, featuredSlugs, projectShowcase, featuredProjectSlug } from "@/content/projects";
import { MAJOR, homeLanding, profile, peerLearning, navLinks } from "@/content/site";

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) return name === "test" ? [] : sourceFiles(full);
    return /\.(tsx?|css)$/.test(name) && !name.endsWith(".gen.ts") ? [full] : [];
  });
}

describe("Portfolio content rules", () => {
  it("keeps five destinations in the requested order", () => {
    expect(navLinks.map((link) => link.to)).toEqual(["/", "/about", "/projects", "/activities", "/contact"]);
  });

  it("groups hackathon participation under Activities, outside project listings", () => {
    expect(activityExperiences.map((entry) => entry.slug)).toEqual(["sports-hackathon", "powerlab-energy-hackathon"]);
    expect(projectWork.map((entry) => entry.slug)).toEqual([
      "reverse-engineering-cooling-fan", "solar-powered-phone-case", "quality-control-toyota", "modaqeq",
      "statistical-analysis-modeling", "handwashing-optimization-full-factorial-doe",
    ]);
    expect(featuredSlugs).not.toContain("sports-hackathon");
    expect(projects.find((entry) => entry.slug === "sports-hackathon")).toBeDefined();
  });
  it("preserves the EISE131 channel and its 143 subscribers", () => {
    const channel = peerLearning.channels.find((entry) => entry.code === "EISE131");
    expect(channel?.subscribers).toBe(143);
    expect(channel?.url).toBe("https://t.me/statuniofjed");
  });

  it("preserves the EISE232 channel and its 81 subscribers", () => {
    const channel = peerLearning.channels.find((entry) => entry.code === "EISE232");
    expect(channel?.subscribers).toBe(81);
    expect(channel?.url).toBe("https://t.me/EISE232mid");
  });

  it("keeps Home an overview linking to the four detail pages in nav order", () => {
    expect(`${profile.major} ${homeLanding.studentLabel}`).toBe("Industrial & Systems Engineering Student");
    expect(homeLanding.previews.map((preview) => preview.to)).toEqual([
      "/about", "/projects", "/activities", "/contact",
    ]);
  });

  it("names the major consistently as 'Industrial & Systems Engineering'", () => {
    expect(MAJOR).toBe("Industrial & Systems Engineering");
    expect(profile.major).toBe(MAJOR);
  });

  it("never uses the old major name 'Industrial Engineering' anywhere in the site source", () => {
    const offenders = sourceFiles(join(process.cwd(), "src")).filter((f) =>
      /Industrial Engineering/i.test(readFileSync(f, "utf8")),
    );
    expect(offenders).toEqual([]);
  });

  it("includes the three confirmed projects", () => {
    const titles = projects.map((p) => p.title);
    expect(titles).toContain("Reverse Engineering of a Handheld Cooling Fan");
    expect(titles).toContain("Solar-Powered Phone Case Project");
    expect(titles).toContain("Sports Hackathon Participation");
  });

  it("files each Projects page entry under one of the three filters", () => {
    const byFilter = Object.fromEntries(projectShowcase.map((p) => [p.slug, p.filter]));
    expect(byFilter).toEqual({
      modaqeq: "systems", "powerlab-energy-hackathon": "hackathons", "sports-hackathon": "hackathons",
      "solar-powered-phone-case": "engineering", "reverse-engineering-cooling-fan": "engineering",
      "quality-control-toyota": "systems",
      "handwashing-optimization-full-factorial-doe": "systems",
      "statistical-analysis-modeling": "systems",
    });
    expect(featuredProjectSlug).toBe("modaqeq");
  });

  it("identifies MODAQEQ as a selected-requirements prototype for the confirmed engineering hackathon", () => {
    const matches = projects.filter((entry) => entry.slug === "modaqeq");
    expect(matches).toHaveLength(1);
    const project = matches[0];
    expect(project?.title).toBe("MODAQEQ | Engineering Hackathon");
    expect(project?.category).toBe("Saudi Council of Engineers · 4th Engineering Conference");
    expect(project?.summary).toBe(
      "An intelligent residential-plan checking solution designed to help identify compliance issues against selected Saudi Building Code requirements while considering Jeddah’s Hijazi urban identity.",
    );
    expect(project?.overview[1]).toContain(
      "engineering hackathon organized by the Saudi Council of Engineers as part of the 4th Engineering Conference",
    );
    expect(project?.sections.find((section) => section.title === "System Logic")?.body?.[0]).toContain(
      "selected requirements, not the entire Saudi Building Code",
    );
  });

  it("states the hackathon results exactly as confirmed", () => {
    const facts = (slug: string) => projects.find((p) => p.slug === slug)?.facts.map((f) => f.value);
    expect(facts("powerlab-energy-hackathon")).toContain("5th place");
    expect(facts("sports-hackathon")).toContain("Ranked 330 out of 850+ participants");
  });

  it("keeps the statistical entry an applied Minitab coursework collection with all nine method groups", () => {
    const project = projects.find((entry) => entry.slug === "statistical-analysis-modeling");
    expect(project?.category).toBe("Academic Coursework · EISE 232 · University of Jeddah");
    expect(project?.facts).toContainEqual({ label: "Type", value: "Applied coursework exercise collection" });
    expect(project?.facts).toContainEqual({ label: "Tool", value: "Minitab" });
    expect(project?.sections.find((section) => section.title === "Methods & Tools")?.list).toEqual([
      "Descriptive Statistics and Probability Plots",
      "One-Sample and Two-Sample t-Tests",
      "One- and Two-Variance Tests",
      "Chi-Square Tests",
      "One-Way ANOVA",
      "Simple and Multiple Linear Regression",
      "Best Subsets Regression",
      "Mann–Whitney and Kruskal–Wallis Tests",
      "Runs Test and Spearman Correlation",
    ]);
  });

  it("records the handwashing study design without reporting experimental outcomes", () => {
    const project = projects.find((entry) => entry.slug === "handwashing-optimization-full-factorial-doe");
    expect(project?.sections.find((section) => section.title === "Study Design")?.list).toEqual([
      "2³ Full Factorial Design",
      "3 factors, each at 2 levels: soap type, water temperature, and wash duration",
      "8 factorial combinations plus 4 center points (12 randomized runs)",
      "Response: percentage reduction in microbial count (CFUs)",
      "Minitab used for statistical analysis",
    ]);
    expect(project?.highlights).toBeUndefined();
  });

  it("limits the handwashing contribution to the Full Factorial design component", () => {
    const project = projects.find((entry) => entry.slug === "handwashing-optimization-full-factorial-doe");
    expect(project?.sections.find((section) => section.title === "My Contribution")?.body).toEqual([
      "Contributed to the Full Factorial design component of the team project.",
    ]);
  });

  it("puts the requested statistical and experimental-design tags on the relevant cards", () => {
    const coursework = projects.find((entry) => entry.slug === "statistical-analysis-modeling");
    const doe = projects.find((entry) => entry.slug === "handwashing-optimization-full-factorial-doe");
    expect(coursework?.tags).toEqual(["Minitab", "Statistical Analysis", "Hypothesis Testing", "ANOVA", "Regression Analysis"]);
    expect(doe?.tags).toEqual(["Minitab", "Statistical Analysis", "Experimental Design", "Full Factorial Design"]);
  });

  it("gives every project a unique link", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});
