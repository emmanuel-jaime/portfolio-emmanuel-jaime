export const siteConfig = {
  name: "Enrique Emmanuel Jaime",
  title: "Portfolio | Enrique Emmanuel Jaime",
  professionalTitle:
    "Analista de Datos · Desarrollador de Software · Estudiante de Ingeniería en IA",
  description:
    "Desarrollo soluciones basadas en datos, software, automatización e inteligencia artificial para transformar información en decisiones y mejorar procesos empresariales.",
  location: "Tucumán, Argentina",
  email: "emmanuel.jaime.dev@gmail.com",
  github: "https://github.com/emmanuel-jaime",
  linkedin: "https://www.linkedin.com/in/enrique-emmanuel-jaime/",
  baseUrl:
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://portfolio-emmanuel-jaime.vercel.app",
  cvUrl: "/cv/enrique-emmanuel-jaime-cv.pdf",
  githubUsername: "emmanuel-jaime",
  featuredRepositories: ["portfolio-emmanuel-jaime", "stockflow-comercios"],
} as const;

export const navigation = [
  { label: "Inicio", href: "/#inicio" },
  { label: "Sobre mí", href: "/#sobre-mi" },
  { label: "Proyectos", href: "/#proyectos" },
  { label: "Habilidades", href: "/#habilidades" },
  { label: "Trayectoria", href: "/#trayectoria" },
  { label: "Contacto", href: "/#contacto" },
] as const;
