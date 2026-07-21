import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { ContactForm } from "@/components/sections/contact-form";
import { SectionTitle } from "@/components/ui/section-title";
import { ShareButton } from "@/components/ui/share-button";
import { siteConfig } from "@/data/site";

export function ContactSection() {
  return (
    <section className="section-shell contact-section" id="contacto">
      <div className="container">
        <SectionTitle eyebrow="05 · Contacto" title="¿Hay un problema interesante por resolver?" description="Estoy abierto a oportunidades junior, proyectos y conversaciones sobre datos, software, automatización e inteligencia artificial." />
        <div className="contact-grid">
          <div className="contact-aside">
            <a href={`mailto:${siteConfig.email}`}><Mail size={20} /><span><small>Correo</small>{siteConfig.email}</span></a>
            <a href={siteConfig.github} target="_blank" rel="noreferrer"><Github size={20} /><span><small>GitHub</small>@emmanuel-jaime</span></a>
            <a href={siteConfig.linkedin} target="_blank" rel="noreferrer"><Linkedin size={20} /><span><small>LinkedIn</small>Enrique Emmanuel Jaime</span></a>
            <div><MapPin size={20} /><span><small>Ubicación</small>{siteConfig.location}</span></div>
            <ShareButton linkedin url={siteConfig.baseUrl} title={siteConfig.title} />
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
