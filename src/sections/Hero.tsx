import { lazy, Suspense } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, Mail } from 'lucide-react';
import { site } from '../data/site';
import TextReveal from '../components/ui/TextReveal';
import { GitHubBrandIcon, LinkedInBrandIcon } from '../components/ui/BrandIcons';

const GlassSculpture = lazy(() => import('../components/three/GlassSculpture'));

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const artworkY = useTransform(scrollY, [0, 700], [0, 115]);
  const artworkOpacity = useTransform(scrollY, [0, 650], [1, 0.35]);
  const reveal = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : delay },
  });

  return (
    <section className="hero-section" id="home">
      <div className="hero-background-grid" aria-hidden="true" />
      <div className="hero-copy page-shell">
        <motion.div className="hero-kicker" {...reveal(0.05)}>
          <span>{site.education}</span>
        </motion.div>

        <h1 className="hero-headline">
          <TextReveal as="span" text="Building intelligent" className="hero-title-line" delay={0.08} stagger={0.085} />
          <br />
          <TextReveal as="span" text="systems & experiences." className="hero-title-line hero-title-accent" delay={0.22} stagger={0.085} />
        </h1>

        <motion.p className="hero-description" {...reveal(0.28)}>
          I'm <strong>Vighnesh Baral</strong>, a developer focused on AI and machine learning. I explore
          data science and software engineering, turning ideas into thoughtful applications built around data.
        </motion.p>

        <motion.div className="hero-actions" {...reveal(0.4)}>
          <a className="button button-dark" href="#projects">
            Explore my work <ArrowRight size={16} />
          </a>
          <a className="button button-light" href="#creative">
            Creative portfolio <ArrowRight size={16} />
          </a>
        </motion.div>

        <motion.div className="hero-social-row" {...reveal(0.52)} aria-label="Contact and profile links">
          {site.linkedinUrl && <a href={site.linkedinUrl} target="_blank" rel="noreferrer" aria-label="Visit LinkedIn profile"><LinkedInBrandIcon className="social-brand-icon" size={15} /> LinkedIn</a>}
          {site.githubUrl && <a href={site.githubUrl} target="_blank" rel="noreferrer" aria-label="Visit GitHub profile"><GitHubBrandIcon className="social-brand-icon" size={16} /> GitHub</a>}
          {site.email && <a href={`mailto:${site.email}`} aria-label={`Email ${site.email}`}><Mail size={15} /> Email</a>}
          {!site.githubUrl && !site.linkedinUrl && !site.email && <span className="hero-social-note">AI / ML <i /> Software Development <i /> Visual Design</span>}
        </motion.div>
      </div>

      <motion.div
        className="hero-artwork page-shell"
        style={reduceMotion ? undefined : { y: artworkY, opacity: artworkOpacity }}
        initial={reduceMotion ? false : { opacity: 0, scale: 0.94, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 1, delay: reduceMotion ? 0 : 0.3 }}
      >
        <motion.div className="artwork-label artwork-label-left" animate={reduceMotion ? undefined : { y: [0, -9, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}><span>01</span> / INTELLIGENCE</motion.div>
        <motion.div className="artwork-label artwork-label-right" animate={reduceMotion ? undefined : { y: [0, 8, 0] }} transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}>FORM MEETS FUNCTION <span>↗</span></motion.div>
        <div className="artwork-orbit-tag orbit-tag-one" aria-hidden="true">DATA <span>↗</span></div>
        <div className="artwork-orbit-tag orbit-tag-two" aria-hidden="true">MODEL / 01</div>
        <Suspense fallback={<div className="sculpture-loading" aria-hidden="true" />}>
          <GlassSculpture />
        </Suspense>
      </motion.div>

      <a className="scroll-cue" href="#projects">
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={14} />
      </a>
    </section>
  );
}
