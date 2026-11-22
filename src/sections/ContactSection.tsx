import { ArrowUpRight, Mail } from 'lucide-react';
import { site } from '../data/site';
import ScrollReveal from '../components/ui/ScrollReveal';
import InteractiveContactSphere from '../components/ui/InteractiveContactSphere';
import { GitHubBrandIcon, LinkedInBrandIcon } from '../components/ui/BrandIcons';

export default function ContactSection() {
  const hasLinks = site.contactEmail || site.githubUrl || site.linkedinUrl;

  return (
    <section className="contact-section" id="contact">
      <ScrollReveal className="page-shell contact-inner" distance={38}>
        <InteractiveContactSphere />
        <div className="contact-content">
          <div className="section-eyebrow"><span className="section-number">05</span><span>What's next</span></div>
          <h2>Let's make<br /><span>something meaningful.</span></h2>
          <p>Open to thoughtful conversations, learning opportunities and collaborations around AI, software and creative technology.</p>
          {hasLinks ? (
            <div className="contact-links">
              {site.contactEmail && <a className="button button-dark" href={`mailto:${site.contactEmail}`}>Say Hi <Mail size={16} /></a>}
              {site.linkedinUrl && <a href={site.linkedinUrl} target="_blank" rel="noreferrer"><LinkedInBrandIcon className="social-brand-icon" size={16} /> Lets Connect <ArrowUpRight size={14} /></a>}
              {site.githubUrl && <a href={site.githubUrl} target="_blank" rel="noreferrer"><GitHubBrandIcon className="social-brand-icon" size={16} /> GitHub <ArrowUpRight size={14} /></a>}
            </div>
          ) : (
            <p className="contact-setup-note">Contact links will appear here once the verified email and profile URLs are added.</p>
          )}
        </div>
      </ScrollReveal>
    </section>
  );
}
