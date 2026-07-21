import { ArrowUpRight, Github, LockKeyhole } from "lucide-react";
import Link from "next/link";
import type { Project } from "@/types/project";
import { ProjectVisual } from "@/components/projects/project-visual";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="project-card">
      <Link href={`/proyectos/${project.slug}`} className="project-visual-link" aria-label={`Ver caso de estudio: ${project.name}`}>
        <ProjectVisual project={project} />
      </Link>
      <div className="project-card-content">
        <div className="project-meta"><span>0{index + 1}</span><span>{project.category}</span></div>
        <div><span className={`status status-${project.accent}`}>{project.status}</span></div>
        <h3><Link href={`/proyectos/${project.slug}`}>{project.name}</Link></h3>
        <p>{project.description}</p>
        <div className="tech-list">{project.technologies.slice(0, 5).map((tech) => <span key={tech}>{tech}</span>)}</div>
        <div className="project-card-footer">
          <Link className="text-link" href={`/proyectos/${project.slug}`}>Ver caso de estudio <ArrowUpRight size={16} /></Link>
          <span className="source-indicator">{project.openSource ? <><Github size={15} /> Open source</> : <><LockKeyhole size={15} /> Caso documentado</>}</span>
        </div>
      </div>
    </article>
  );
}
