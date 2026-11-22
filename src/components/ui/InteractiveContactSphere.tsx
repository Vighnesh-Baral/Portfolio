import { useState, type PointerEvent } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';

export default function InteractiveContactSphere() {
  const reduceMotion = useReducedMotion() ?? false;
  const [isEngaged, setIsEngaged] = useState(false);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const springConfig = { stiffness: 115, damping: 20, mass: 0.65 };
  const smoothX = useSpring(pointerX, springConfig);
  const smoothY = useSpring(pointerY, springConfig);

  const rotateY = useTransform(smoothX, [-1, 1], [-13, 13]);
  const rotateX = useTransform(smoothY, [-1, 1], [13, -13]);
  const driftX = useTransform(smoothX, [-1, 1], [-9, 9]);
  const driftY = useTransform(smoothY, [-1, 1], [-9, 9]);

  const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (reduceMotion || event.pointerType === 'touch') return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;

    pointerX.set(Math.max(-1, Math.min(1, (x - 0.5) * 2)));
    pointerY.set(Math.max(-1, Math.min(1, (y - 0.5) * 2)));
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <motion.button
      type="button"
      className={`contact-orb${isEngaged ? ' is-engaged' : ''}`}
      style={
        reduceMotion
          ? undefined
          : {
              rotateX,
              rotateY,
              x: driftX,
              y: driftY,
            }
      }
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      onBlur={resetPointer}
      onClick={() => setIsEngaged((current) => !current)}
      aria-label="Interactive glass sphere. Activate to intensify its orbital animation."
      aria-pressed={isEngaged}
      title="Move your pointer over the sphere, or click to activate it"
    >
      <span className="contact-orb-glow" />
      <span className="contact-orb-highlight" />
      <span className="contact-orb-orbit contact-orb-orbit-primary" />
      <span className="contact-orb-orbit contact-orb-orbit-secondary" />
      <span className="contact-orb-core" />
      <span className="contact-orb-spark contact-orb-spark-one" />
      <span className="contact-orb-spark contact-orb-spark-two" />
    </motion.button>
  );
}
