import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProjectCard } from "@/components/projects/project-card";
import { projects } from "@/data/projects";

describe("ProjectCard", () => {
  it("renders project content and its detail route", () => {
    render(<ProjectCard project={projects[0]} index={0} />);
    expect(screen.getByRole("heading", { name: projects[0].name })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /caso de estudio/i })[0]).toHaveAttribute("href", `/proyectos/${projects[0].slug}`);
    expect(screen.getByText("En desarrollo activo")).toBeInTheDocument();
  });
});
