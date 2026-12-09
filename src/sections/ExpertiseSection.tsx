import { ArrowUpRight, Braces, BrainCircuit, Code2, Layers3 } from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading';
import ScrollReveal from '../components/ui/ScrollReveal';
import { skillGroups } from '../data/projects';

const icons = [BrainCircuit, Braces, Code2, Layers3];

export default function ExpertiseSection() {
  return (
    <section className="content-section expertise-section" id="expertise">
      <div className="page-shell">
        <ScrollReveal className="section-topline">
          <SectionHeading
            eyebrow="What I work with"
            number="02"
            title="Curiosity, backed by code."
            description="My current toolkit spans machine learning, programming and software development, with creative tools alongside."
          />
        </ScrollReveal>

        <div className="expertise-grid">
          {skillGroups.map((group, index) => {
            const Icon = icons[index];
            return (
              <ScrollReveal key={group.title} className="expertise-card-reveal" delay={index * 0.08} distance={30}>
              <article className="expertise-card">
                <div className="expertise-card-head">
                  <span className="expertise-icon"><Icon size={19} strokeWidth={1.7} /></span>
                  <span className="expertise-index">0{index + 1}</span>
                </div>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <div className="tag-list">
                  {group.skills.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}
                </div>
              </article>
              </ScrollReveal>
            );
          })}
        </div>
        <ScrollReveal className="expertise-footnote">
          <span>Tools and technologies are an evolving part of the journey.</span>
          <a href="#about">A little about me <ArrowUpRight size={15} /></a>
        </ScrollReveal>
      </div>
    </section>
  );
}
