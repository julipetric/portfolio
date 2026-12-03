import { Shell } from "@/components/Shell";
import { Hero } from "@/components/Hero";
import {
  AboutSection,
  ContactSection,
  ExperienceSection,
  SkillsSection,
  WorkSection,
} from "@/components/Sections";

export default function Home() {
  return (
    <Shell current="home">
      <Hero />
      <WorkSection />
      <ExperienceSection />
      <SkillsSection />
      <AboutSection />
      <ContactSection />
    </Shell>
  );
}
