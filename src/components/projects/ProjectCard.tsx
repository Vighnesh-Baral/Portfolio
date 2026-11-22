import { ArrowUpRight, Activity, Flag, Trophy } from 'lucide-react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import type { PointerEvent } from 'react';
import type { Project } from '../../data/projects';
import { Link } from 'react-router-dom';

function FormulaVisual() {
  return (
    <div className="project-visual formula-visual" aria-hidden="true">
      <div className="visual-topline"><span>RACE INTELLIGENCE</span><span>F1 / 01</span></div>
      <svg className="track-illustration" viewBox="0 0 520 270" fill="none">
        <path d="M70 183 C80 82 138 47 216 62 C278 74 287 118 250 145 C220 168 226 203 287 211 C354 220 424 190 435 128 C444 77 407 47 359 53" stroke="rgba(255,255,255,.18)" strokeWidth="26" strokeLinecap="round" />
        <path d="M70 183 C80 82 138 47 216 62 C278 74 287 118 250 145 C220 168 226 203 287 211 C354 220 424 190 435 128 C444 77 407 47 359 53" stroke="#dce4ff" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="5 8" />
        <circle cx="70" cy="183" r="8" fill="#aebcff" />
        <circle cx="359" cy="53" r="8" fill="#ffffff" />
      </svg>
      <div className="visual-bottomline"><span>POLE PREDICTOR</span><span>RACE PREDICTOR</span></div>
      <div className="visual-stamp"><Flag size={15} /> GRAND PRIX</div>
    </div>
  );
}

function FootballVisual() {
  return (
    <div className="project-visual football-visual" aria-hidden="true">
      <div className="visual-topline"><span>MATCH INTELLIGENCE</span><span>PL / 02</span></div>
      <div className="pitch-art">
        <div className="pitch-halfline" />
        <div className="pitch-circle" />
        <div className="pitch-box pitch-box-left" />
        <div className="pitch-box pitch-box-right" />
        <div className="pitch-dot pitch-dot-left" />
        <div className="pitch-dot pitch-dot-right" />
        <div className="pitch-ball"><Trophy size={17} /></div>
      </div>
      <div className="football-metrics">
        <div><strong>H</strong><span>HOME</span></div>
        <div><strong>D</strong><span>DRAW</span></div>
        <div><strong>A</strong><span>AWAY</span></div>
      </div>
      <div className="visual-bottomline"><span>FORM</span><span>TEAM STRENGTH</span><span>HOME ADVANTAGE</span></div>
    </div>
  );
}

export default function ProjectCard({ project }: { project: Project }) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 180, damping: 20, mass: 0.5 });
  const springY = useSpring(rotateY, { stiffness: 180, damping: 20, mass: 0.5 });

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(y * -3.5);
    rotateY.set(x * 4.5);
  };

  const resetTilt = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const projectPath = project.visual === 'formula'
    ? '/projects/grand-prix-predictor'
    : '/projects/premier-league-predictor';

  return (
    <Link to={projectPath} className="project-card-link" aria-label={`Read the ${project.title} case study`}>
    <motion.article
      className="project-card"
      style={{ rotateX: springX, rotateY: springY, transformPerspective: 900 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
    >
      <div className="project-card-visual">
        {project.visual === 'formula' ? <FormulaVisual /> : <FootballVisual />}
      </div>
      <div className="project-card-content">
        <div className="project-card-meta">
          <span>{project.number} / {project.category}</span>
          <span className="project-status"><Activity size={12} /> {project.status}</span>
        </div>
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <p className="project-details">{project.details}</p>
        <div className="tag-list">
          {project.tags.map((tag) => <span className="skill-tag" key={tag}>{tag}</span>)}
        </div>
        <div className="project-card-foot">
          <span>Project overview</span>
          <ArrowUpRight size={17} />
        </div>
      </div>
    </motion.article>
    </Link>
  );
}
