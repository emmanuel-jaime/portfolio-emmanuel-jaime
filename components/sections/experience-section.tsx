import { ArrowUpRight, BookOpen, BriefcaseBusiness } from "lucide-react";
import { SectionTitle } from "@/components/ui/section-title";
import { timeline } from "@/data/experience";

export function ExperienceSection() {
  return (
    <section className="section-shell timeline-section" id="trayectoria">
      <div className="container">
        <SectionTitle eyebrow="04 · Trayectoria" title="Formación en curso. Experiencia en movimiento." />
        <div className="timeline">
          {timeline.map((item, index) => (
            <article className="timeline-item" key={item.title}>
              <div className="timeline-marker">{index === 0 ? <BookOpen size={22} /> : <BriefcaseBusiness size={22} />}</div>
              <div className="timeline-period">{item.period}</div>
              <div className="timeline-content"><span>{item.type}</span><h3>{item.title}</h3><h4>{item.organization}</h4><p>{item.description}</p></div>
            </article>
          ))}
        </div>
        <div className="interest-banner">
          <div><span>Áreas de interés</span><h3>Datos · BI · Software · Data Engineering · Soluciones con IA</h3></div>
          <a className="button button-secondary" href="#contacto">Explorar una colaboración <ArrowUpRight size={18} /></a>
        </div>
      </div>
    </section>
  );
}
