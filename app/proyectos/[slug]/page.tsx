import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GitHubRepositoryInfo } from "@/components/projects/github-repository-info";
import { ProjectVisual } from "@/components/projects/project-visual";
import { ShareButton } from "@/components/ui/share-button";
import { getProjectBySlug, projects } from "@/data/projects";
import { siteConfig } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  const title = `${project.name} — Caso de estudio`;
  const path = `/proyectos/${project.slug}`;
  return { title, description: project.description, alternates: { canonical: path }, openGraph: { type: "article", title, description: project.description, url: path, images: [{ url: "/og.png", width: 1200, height: 630, alt: siteConfig.title }] }, twitter: { card: "summary_large_image", title, description: project.description, images: ["/og.png"] } };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  const caseSections = ["Contexto", "Problema y objetivos", "Solución", "Arquitectura", "Desarrollo", "Resultados", "Dificultades", "Aprendizajes", "Próximas mejoras", "Enlaces"];
  const schema = { "@context": "https://schema.org", "@type": project.category.includes("Software") ? "SoftwareApplication" : "CreativeWork", name: project.name, description: project.description, author: { "@type": "Person", name: siteConfig.name }, dateCreated: project.date === "Próximamente" ? undefined : project.date, url: `${siteConfig.baseUrl}/proyectos/${project.slug}`, applicationCategory: project.category, keywords: project.technologies.join(", ") };

  return <>
    <article>
      <header className="project-detail-hero">
        <div className="container">
          <div className="project-breadcrumb"><Link href="/#proyectos"><ArrowLeft size={15} /> Proyectos</Link><span>/</span><span>{project.category}</span></div>
          <div className="project-title-grid">
            <div><span className={`status status-${project.accent}`}>{project.status}</span><h1>{project.name}</h1><p>{project.description}</p></div>
            <div className="project-facts"><div><small>Año</small><strong>{project.date}</strong></div><div><small>Rol</small><strong>Proyecto personal</strong></div><div><small>Categoría</small><strong>{project.category}</strong></div><div><small>Código</small><strong>{project.openSource ? "Open source" : "No publicado"}</strong></div></div>
          </div>
          <div className="detail-visual-wrap"><ProjectVisual project={project} /></div>
        </div>
      </header>
      <div className="section-shell"><div className="container detail-layout">
        <nav className="detail-nav" aria-label="Índice del caso de estudio"><span>EN ESTE CASO</span>{caseSections.map((section, index) => <a key={section} href={`#caso-${index + 1}`}>{String(index + 1).padStart(2, "0")} · {section}</a>)}</nav>
        <div>
          <Case number="01" title="Contexto" id="caso-1"><p>{project.eyebrow}. {project.description}</p>{project.note ? <div className="project-note">{project.note}</div> : null}</Case>
          <Case number="02" title="Problema y objetivos" id="caso-2"><div className="case-columns"><div className="case-box"><h3>Problema</h3><p>{project.problem}</p></div><div className="case-box"><h3>Objetivo</h3><p>Diseñar una respuesta técnica clara, verificable y preparada para crecer sin afirmar resultados que todavía no fueron medidos.</p></div></div></Case>
          <Case number="03" title="Solución" id="caso-3"><p>{project.solution}</p><div className="tech-list">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div></Case>
          <Case number="04" title="Arquitectura" id="caso-4"><div className="architecture-flow">{project.architecture.map((step) => <div className="architecture-node" key={step.label}><span>{step.label}</span><p>{step.detail}</p></div>)}</div></Case>
          <Case number="05" title="Desarrollo" id="caso-5"><List items={[project.role, ...project.development, ...project.features]} /></Case>
          <Case number="06" title="Resultados e impacto" id="caso-6"><p>{project.impact}</p></Case>
          <Case number="07" title="Dificultades" id="caso-7"><List items={project.challenges} /></Case>
          <Case number="08" title="Aprendizajes" id="caso-8"><List items={project.learnings} /></Case>
          <Case number="09" title="Próximas mejoras" id="caso-9"><List items={project.nextSteps} /></Case>
          <Case number="10" title="Enlaces" id="caso-10"><div className="project-links">{project.links.repository ? <a className="button button-primary" href={project.links.repository} target="_blank" rel="noreferrer"><Github size={18} /> Ver código <ArrowUpRight size={17} /></a> : null}{project.links.demo ? <a className="button button-secondary" href={project.links.demo} target="_blank" rel="noreferrer">Ver demo <ArrowUpRight size={17} /></a> : null}<ShareButton linkedin url={`/proyectos/${project.slug}`} title={project.name} /></div>{project.repositoryName ? <GitHubRepositoryInfo repositoryName={project.repositoryName} /> : null}{!project.links.repository && !project.links.demo ? <p>Los enlaces se publicarán cuando exista una versión verificable del proyecto.</p> : null}</Case>
        </div>
      </div></div>
    </article>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
  </>;
}

function Case({ number, title, id, children }: { number: string; title: string; id: string; children: React.ReactNode }) { return <section className="case-section" id={id}><span>{number} · Caso de estudio</span><h2>{title}</h2>{children}</section>; }
function List({ items }: { items: string[] }) { return <ul className="case-list">{items.map((item) => <li key={item}>{item}</li>)}</ul>; }
