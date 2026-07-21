import { Database, Layers3, LineChart, Network, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/project";

const icons = { blue: Layers3, cyan: Database, violet: LineChart, amber: Network, rose: Sparkles };

export function ProjectVisual({ project, compact = false }: { project: Project; compact?: boolean }) {
  const Icon = icons[project.accent];
  return (
    <div className={cn("project-visual", `accent-${project.accent}`, compact && "compact")} aria-hidden="true">
      <div className="visual-grid" />
      <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
      <Icon className="visual-icon" />
      <span className="visual-code">{project.slug.slice(0, 2).toUpperCase()}—{project.date === "Próximamente" ? "NEXT" : project.date}</span>
    </div>
  );
}
