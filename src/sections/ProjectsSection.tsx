import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading';
import ProjectCard from '../components/projects/ProjectCard';
import ScrollReveal from '../components/ui/ScrollReveal';
import { projects } from '../data/projects';

export default function ProjectsSection() {
  return (
    <section className="content-section projects-section" id="projects">
      <div className="page-shell">
        <ScrollReveal className="section-topline">
          <SectionHeading
            eyebrow="Selected work"
            number="01"
            title="Ideas, engineered."
            description="A closer look at the machine learning projects I've been exploring, including motorsport prediction and football analytics."
          />
          <span className="section-aside-note">AI / ML · DATA · SOFTWARE</span>
        </ScrollReveal>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <ScrollReveal key={project.number} className="project-card-reveal" delay={index * 0.12} distance={38}>
              <ProjectCard project={project} />
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="section-end-note" delay={0.12}>
          <span>More experiments and case studies will be added as they develop.</span>
          <a href="#contact">Discuss a project <ArrowUpRight size={15} /></a>
        </ScrollReveal>
      </div>
    </section>
  );
}
