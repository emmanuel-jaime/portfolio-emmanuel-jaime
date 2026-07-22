import { ArrowDownRight, ArrowUpRight, Download, Github, Linkedin, Mail, MapPin, Sparkles } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/data/site";

export function Hero() {
  return (
    <section className="hero section-shell" id="inicio">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="availability"><span /> Disponible para oportunidades laborales</div>
          <p className="hero-kicker">Hola, soy Enrique.</p>
          <h1>Convierto datos y procesos en <em>soluciones que avanzan.</em></h1>
          <p className="hero-intro">Soy estudiante de Ingeniería en Inteligencia Artificial y desarrollador orientado al análisis de datos, la automatización y la creación de software para problemas reales.</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/#proyectos">Ver proyectos <ArrowDownRight size={18} /></Link>
            <Link className="button button-secondary" href="/#contacto">Contactarme <ArrowUpRight size={18} /></Link>
            <a className="button button-secondary" href={siteConfig.cvUrl} download="Enrique-Emmanuel-Jaime-CV.pdf"><Download size={18} /> Descargar CV</a>
          </div>
          <div className="social-row" aria-label="Enlaces profesionales">
            <a href={siteConfig.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
            <a href={siteConfig.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a>
            <a href={`mailto:${siteConfig.email}`}><Mail size={18} /> Correo</a>
          </div>
        </div>
        <aside className="hero-panel" aria-label="Perfil profesional">
          <div className="panel-glow" />
          <div className="hero-monogram">EJ<span>.</span></div>
          <div className="panel-content">
            <Sparkles size={22} />
            <p>Analista de Datos<br />Desarrollador de Software<br />Estudiante de Ingeniería en IA</p>
          </div>
          <div className="panel-footer"><MapPin size={16} /> {siteConfig.location}</div>
        </aside>
      </div>
      <div className="container hero-marquee" aria-hidden="true">
        {['DATOS', 'SOFTWARE', 'AUTOMATIZACIÓN', 'IA'].map((item) => <span key={item}>{item}<b>✦</b></span>)}
      </div>
    </section>
  );
}
