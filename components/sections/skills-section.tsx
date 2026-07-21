import { SectionTitle } from "@/components/ui/section-title";
import { skillGroups } from "@/data/skills";

export function SkillsSection() {
  return (
    <section className="section-shell" id="habilidades">
      <div className="container">
        <SectionTitle eyebrow="03 · Capacidades" title="Una caja de herramientas para construir de punta a punta." description="Tecnologías que utilizo en proyectos y continúo profundizando mediante práctica aplicada." />
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className="skill-group" key={group.title}>
              <div className="skill-header"><span>{group.number}</span><h3>{group.title}</h3></div>
              <div className="skill-tags">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
