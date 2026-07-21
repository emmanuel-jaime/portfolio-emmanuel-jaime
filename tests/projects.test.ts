import { describe, expect, it } from "vitest";
import { getProjectBySlug, projects } from "@/data/projects";

describe("project data", () => {
  it("contains the five initial projects with unique slugs", () => {
    expect(projects).toHaveLength(5);
    expect(new Set(projects.map(({ slug }) => slug)).size).toBe(projects.length);
  });

  it("provides complete case-study data", () => {
    for (const project of projects) {
      expect(project.name).toBeTruthy();
      expect(project.problem).toBeTruthy();
      expect(project.solution).toBeTruthy();
      expect(project.architecture.length).toBeGreaterThan(2);
      expect(project.nextSteps.length).toBeGreaterThan(0);
      expect(getProjectBySlug(project.slug)).toEqual(project);
    }
  });
});
