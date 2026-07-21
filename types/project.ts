export type ProjectStatus = "En desarrollo activo" | "En desarrollo" | "Próximamente" | "Caso conceptual";

export type ProjectLink = {
  repository?: string;
  demo?: string;
};

export type ArchitectureStep = {
  label: string;
  detail: string;
};

export type Project = {
  slug: string;
  name: string;
  eyebrow: string;
  category: string;
  description: string;
  problem: string;
  solution: string;
  technologies: string[];
  features: string[];
  status: ProjectStatus;
  role: string;
  impact: string;
  date: string;
  featured: boolean;
  openSource: boolean;
  repositoryName?: string;
  links: ProjectLink;
  architecture: ArchitectureStep[];
  development: string[];
  challenges: string[];
  learnings: string[];
  nextSteps: string[];
  note?: string;
  accent: "blue" | "violet" | "cyan" | "amber" | "rose";
};
