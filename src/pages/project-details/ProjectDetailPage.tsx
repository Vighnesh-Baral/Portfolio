import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CircleDot, Activity, Flag, Trophy, CodeXml, Play, ExternalLink } from 'lucide-react';
import { projectDetails } from '../../data/projectDetails';
import WorkflowExplorer from '../../components/projects/WorkflowExplorer';
import TextReveal from '../../components/ui/TextReveal';
import DriveVideoEmbed from '../../components/media/DriveVideoEmbed';
import { site } from '../../data/site';
import '../../styles/project-detail.css';

function ProjectArtwork({ type }: { type: 'formula' | 'football' }) {
  if (type === 'formula') {
    return (
      <div className="detail-artwork detail-artwork-formula" aria-label="Abstract Formula 1 circuit illustration">
        <div className="detail-artwork-label"><span>RACE WEEKEND / DATA SYSTEM</span><span>F1 / 01</span></div>
        <svg viewBox="0 0 900 430" role="img" aria-label="Stylised race circuit line">
          <defs>
            <linearGradient id="trackLine" x1="0" x2="1"><stop stopColor="#b6c5ff"/><stop offset="1" stopColor="#fff"/></linearGradient>
          </defs>
          <path d="M120 285 C80 180 145 90 270 105 C370 120 400 190 340 230 C280 270 310 335 420 340 C555 348 660 300 690 220 C720 145 660 75 570 82" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="52" strokeLinecap="round"/>
          <path d="M120 285 C80 180 145 90 270 105 C370 120 400 190 340 230 C280 270 310 335 420 340 C555 348 660 300 690 220 C720 145 660 75 570 82" fill="none" stroke="url(#trackLine)" strokeWidth="3" strokeDasharray="8 13" strokeLinecap="round"/>
          <circle cx="120" cy="285" r="12" fill="#b6c5ff"/><circle cx="570" cy="82" r="12" fill="#fff"/>
          <circle cx="120" cy="285" r="27" stroke="rgba(182,197,255,.35)" strokeWidth="1.5"/>
          <circle cx="570" cy="82" r="27" stroke="rgba(255,255,255,.35)" strokeWidth="1.5"/>
        </svg>
        <div className="detail-artwork-footer"><span><Flag size={14}/> POLE PREDICTOR</span><span>RACE PREDICTOR <Activity size={14}/></span></div>
      </div>
    );
  }

  return (
    <div className="detail-artwork detail-artwork-football" aria-label="Abstract football pitch illustration">
      <div className="detail-artwork-label"><span>MATCH OUTCOME MODEL</span><span>PL / 02</span></div>
      <div className="detail-pitch">
        <div className="detail-pitch-half"/><div className="detail-pitch-circle"/>
        <div className="detail-pitch-box detail-pitch-box-left"/><div className="detail-pitch-box detail-pitch-box-right"/>
        <div className="detail-pitch-ball"><Trophy size={22}/></div>
      </div>
      <div className="detail-artwork-footer"><span>HOME WIN</span><span>DRAW</span><span>AWAY WIN</span></div>
    </div>
  );
}

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = projectDetails.find((item) => item.slug === slug);

  useEffect(() => {
    if (!project) return;
    document.title = `${project.title} | ${site.name}`;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', project.summary);
    return () => { document.title = `${site.name} | AI/ML Developer`; };
  }, [project]);

  if (!project) return <Navigate to="/" replace />;

  return (
    <div className={`project-detail-page project-detail-${project.accent}`}>
      <header className="detail-header">
        <a href="/" className="detail-brand">{site.monogram}<span>.</span></a>
        <nav aria-label="Project navigation">
          <a href="/#projects">All projects</a>
          <a href="/#about">About</a>
          <a href="/#contact" className="detail-contact-link">Contact <ArrowUpRight size={14}/></a>
        </nav>
      </header>

      <main>
        <section className="detail-hero detail-shell">
          <a href="/#projects" className="detail-back"><ArrowLeft size={15}/> Back to projects</a>
          <div className="detail-hero-copy">
            <div className="detail-eyebrow"><span>{project.number}</span>{project.eyebrow}</div>
            <div className="detail-title-row">
              <TextReveal as="h1" text={project.title} className="detail-main-title" delay={0.08} stagger={0.085} />
              <span className="detail-status"><CircleDot size={12}/>{project.status}</span>
            </div>
            <p className="detail-summary">{project.summary}</p>
            <div className="detail-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          <div className="detail-hero-actions">
            <a className="detail-repo-link" href={project.githubUrl} target="_blank" rel="noreferrer"><CodeXml size={16}/> View source on GitHub <ExternalLink size={13}/></a>
            <a className="detail-demo-jump" href="#project-demo"><Play size={14}/> Watch project demo</a>
          </div>
          </div>
          <ProjectArtwork type={project.accent}/>
        </section>

        <section className="detail-media-section" id="project-demo">
          <div className="detail-shell">
            <div className="detail-section-heading">
              <span className="detail-section-index">LIVE WALKTHROUGH</span>
              <TextReveal as="h2" text="See the platform in action." className="detail-animated-heading" />
              <p>A recorded walkthrough of the actual application, played in an embedded player on this page. Use its controls to play, pause, scrub or enter full screen.</p>
            </div>
            <div className="detail-video-frame">
              <DriveVideoEmbed
                fileId={project.demoVideoId}
                title={`${project.title} project demonstration`}
              />
            </div>
            <a className="detail-video-source" href={`https://drive.google.com/file/d/${encodeURIComponent(project.demoVideoId)}/view`} target="_blank" rel="noreferrer">
              Open in Google Drive <ArrowUpRight size={13} />
            </a>
            <div className="detail-gallery-heading">
              <div><span className="detail-section-index">PRODUCT SCREENSHOTS</span><h3>Inside the application.</h3></div>
              <span>{project.screenshots.length} original screens</span>
            </div>
            <div className="detail-screenshot-grid">
              {project.screenshots.map((shot, index) => (
                <figure className="detail-screenshot-card" key={shot.src}>
                  <a href={shot.src} target="_blank" rel="noreferrer" aria-label={`Open full-size screenshot: ${shot.caption}`}>
                    <img src={shot.src} alt={shot.alt} loading="lazy" />
                    <span className="detail-image-open"><ExternalLink size={15}/></span>
                  </a>
                  <figcaption><span>0{index + 1}</span>{shot.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="detail-section detail-overview-section">
          <div className="detail-shell detail-two-column">
            <div><span className="detail-section-index">01 / OVERVIEW</span><TextReveal as="h2" text="The idea behind the project." className="detail-animated-heading" /></div>
            <div className="detail-prose"><p>{project.overview}</p><h3>The problem</h3><p>{project.problem}</p></div>
          </div>
        </section>

        <section className="detail-section detail-architecture-section">
          <div className="detail-shell">
            <div className="detail-section-heading"><span className="detail-section-index">02 / SYSTEM ARCHITECTURE</span><TextReveal as="h2" text="The system behind the interface." className="detail-animated-heading" /><p>How the application, data sources and prediction components fit together.</p></div>
            <div className="detail-architecture-grid">
              {project.architecture.map((item, index) => <article className="detail-architecture-card" key={item.title}><span>0{index + 1}</span><h3>{item.title}</h3><p>{item.description}</p></article>)}
            </div>
          </div>
        </section>

        <section className="detail-section">
          <div className="detail-shell">
            <div className="detail-section-heading"><span className="detail-section-index">03 / APPROACH</span><TextReveal as="h2" text="How the system is designed." className="detail-animated-heading" /></div>
            <div className="detail-approach-grid">
              {project.approach.map((item, index) => (
                <article className="detail-approach-card" key={item.title}>
                  <span>0{index + 1}</span><h3>{item.title}</h3><p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="detail-data-section">
          <div className="detail-shell">
            <div className="detail-section-heading"><span className="detail-section-index">04 / DATA SNAPSHOT</span><TextReveal as="h2" text="Working with the data." className="detail-animated-heading" /><p>Dataset counts and descriptive statistics from the current project work. These are not model-performance scores.</p></div>
            <div className="detail-stat-grid">
              {project.dataPoints.map((item) => <div className="detail-stat" key={item.label}><strong>{item.value}</strong><span>{item.label}</span></div>)}
            </div>
            <p className="detail-data-note">{project.evaluation}</p>
            <div className="detail-evaluation-grid">
              {project.evaluationMetrics.map((metric) => <article className="detail-evaluation-card" key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span>{metric.note && <p>{metric.note}</p>}</article>)}
            </div>
          </div>
        </section>

        <section className="detail-section">
          <div className="detail-shell">
            <div className="detail-section-heading"><span className="detail-section-index">05 / WORKFLOW</span><TextReveal as="h2" text="From raw data to predictions." className="detail-animated-heading" /></div>
            <WorkflowExplorer steps={project.workflow} projectTitle={project.title} />
          </div>
        </section>

        <section className="detail-section detail-limitations-section">
          <div className="detail-shell detail-two-column">
            <div><span className="detail-section-index">06 / ENGINEERING NOTES</span><TextReveal as="h2" text="What needs careful handling." className="detail-animated-heading" /></div>
            <div className="detail-prose"><ul>{project.limitations.map((item) => <li key={item}>{item}</li>)}</ul></div>
          </div>
        </section>

        <section className="detail-section">
          <div className="detail-shell">
            <div className="detail-section-heading"><span className="detail-section-index">07 / NEXT STEPS</span><TextReveal as="h2" text="Where the work goes next." className="detail-animated-heading" /></div>
            <div className="detail-next-grid">{project.nextSteps.map((item, index) => <div key={item}><span>0{index + 1}</span><p>{item}</p></div>)}</div>
          </div>
        </section>

        <section className="detail-cta-section">
          <div className="detail-shell detail-cta-inner">
            <div><span className="detail-section-index">MORE FROM THE PORTFOLIO</span><TextReveal as="h2" text="Explore the other project." className="detail-animated-heading" /></div>
            <Link to={`/projects/${project.slug === 'grand-prix-predictor' ? 'premier-league-predictor' : 'grand-prix-predictor'}`} className="detail-other-link">{project.slug === 'grand-prix-predictor' ? 'Premier League Match Predictor' : 'The Grand Prix Predictor'} <ArrowUpRight size={17}/></Link>
          </div>
        </section>
      </main>
      <footer className="detail-footer detail-shell"><a href="/">{site.name}</a><span>© {new Date().getFullYear()} · Built with curiosity.</span><a href="/#projects">Back to portfolio <ArrowUpRight size={14}/></a></footer>
    </div>
  );
}
