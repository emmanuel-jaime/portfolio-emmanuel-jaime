import { ArrowUpRight, Binary, BrainCircuit, ChartNoAxesCombined } from "lucide-react";
import { SectionTitle } from "@/components/ui/section-title";

const principles = [
  { icon: ChartNoAxesCombined, title: "Entender antes de medir", text: "Parto del problema y las preguntas de negocio para elegir datos y métricas relevantes." },
  { icon: Binary, title: "Construir con intención", text: "Diseño soluciones mantenibles, documentadas y alineadas con el alcance real." },
  { icon: BrainCircuit, title: "Aprender en cada iteración", text: "Uso los proyectos como espacio de práctica, validación y mejora continua." },
];

export function About() {
  return (
    <section className="section-shell" id="sobre-mi">
      <div className="container">
        <SectionTitle eyebrow="01 · Sobre mí" title="Curiosidad técnica, mirada de negocio." />
        <div className="about-grid">
          <div className="about-lead">
            <p>Estudio Ingeniería en Inteligencia Artificial y desarrollo software mientras oriento mi perfil hacia el análisis de datos.</p>
            <a className="text-link" href="mailto:emmanuel.jaime.dev@gmail.com">Conversemos sobre una oportunidad <ArrowUpRight size={16} /></a>
          </div>
          <div className="about-body">
            <p>Me interesa transformar datos dispersos en información útil y convertir procesos complejos en soluciones claras. Disfruto entender cómo funciona un negocio, detectar dónde existe fricción y construir una respuesta técnica proporcionada al problema.</p>
            <p>Actualmente desarrollo proyectos con tecnologías modernas de web, datos, cloud e inteligencia artificial. Busco una oportunidad donde pueda aportar esta combinación, aprender de un equipo y seguir creciendo con desafíos reales.</p>
          </div>
        </div>
        <div className="principles-grid">
          {principles.map(({ icon: Icon, title, text }, index) => (
            <article className="principle-card" key={title}>
              <div><span>0{index + 1}</span><Icon size={24} /></div>
              <h3>{title}</h3><p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
