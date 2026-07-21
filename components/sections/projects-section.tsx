import { ProjectCard } from "@/components/projects/project-card";
import { SectionTitle } from "@/components/ui/section-title";
import { projects } from "@/data/projects";

export function ProjectsSection() {
  return (
    <section className="section-shell projects-section" id="proyectos">
      <div className="container">
        <SectionTitle eyebrow="02 · Trabajo seleccionado" title="Proyectos que conectan tecnología y propósito." description="Cada proyecto está documentado como un caso: problema, decisiones, arquitectura, aprendizajes y próximos pasos." />
        <div className="projects-grid">{projects.map((project, index) => <ProjectCard project={project} index={index} key={project.slug} />)}</div>
      </div>
    </section>
  );
}
