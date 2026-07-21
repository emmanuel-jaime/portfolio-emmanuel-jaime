import { About } from "@/components/sections/about";
import { ContactSection } from "@/components/sections/contact-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { Hero } from "@/components/sections/hero";
import { ProjectsSection } from "@/components/sections/projects-section";
import { SkillsSection } from "@/components/sections/skills-section";

export default function Home() {
  return <><Hero /><About /><ProjectsSection /><SkillsSection /><ExperienceSection /><ContactSection /></>;
}
