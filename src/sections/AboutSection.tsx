import { ArrowUpRight, GraduationCap, Sparkles } from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading';
import ScrollReveal from '../components/ui/ScrollReveal';
import { site } from '../data/site';

export default function AboutSection() {
  return (
    <section className="content-section about-section" id="about">
      <div className="page-shell about-layout">
        <ScrollReveal className="about-heading-wrap">
          <SectionHeading
            eyebrow="A little about me"
            number="04"
            title="Technical thinking. Creative perspective."
            description="I enjoy moving between analytical thinking and visual experimentation."
          />
        </ScrollReveal>

        <ScrollReveal className="about-copy" delay={0.12} distance={32}>
          <p className="about-lead">
            I'm Vighnesh, a computer science student building my foundation in <em>machine learning</em>,
            <em> data science</em> and <em>software engineering</em>.
          </p>
          <p>
            I like understanding how systems work, turning raw information into useful signals and
            building interfaces that make technology easier to use. My background in graphic design,
            motion and 3D gives me another way to think about the products I create.
          </p>

          <div className="about-facts">
            <div><GraduationCap size={18} /><span>{site.education}</span></div>
            <div><Sparkles size={18} /><span>Interested in AI, machine learning, software and creative technology</span></div>
          </div>
          {site.resumeUrl && (
            <a className="text-link" href={site.resumeUrl} target="_blank" rel="noreferrer">
              View resume <ArrowUpRight size={16} />
            </a>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
}
