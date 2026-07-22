import { Github, Linkedin, Mail, ArrowUpRight, Download } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <span className="brand-mark">EJ</span>
          <p>Datos, software e IA para resolver problemas reales.</p>
        </div>
        <div className="footer-links">
          <a href={siteConfig.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub <ArrowUpRight size={14} /></a>
          <a href={siteConfig.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn <ArrowUpRight size={14} /></a>
          <a href={`mailto:${siteConfig.email}`}><Mail size={18} /> Correo <ArrowUpRight size={14} /></a>
          <a href={siteConfig.cvUrl} download="Enrique-Emmanuel-Jaime-CV.pdf"><Download size={18} /> Descargar CV <ArrowUpRight size={14} /></a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Enrique Emmanuel Jaime</span>
        <Link href="/#inicio">Volver arriba ↑</Link>
      </div>
    </footer>
  );
}
