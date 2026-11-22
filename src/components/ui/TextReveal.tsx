import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

type RevealTag = 'span' | 'h1' | 'h2' | 'h3' | 'p';

type TextRevealProps = {
  text: string;
  as?: RevealTag;
  className?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  threshold?: number;
};

export default function TextReveal({
  text,
  as = 'span',
  className,
  delay = 0,
  stagger = 0.075,
  duration = 0.7,
  threshold = 0.2,
}: TextRevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: threshold });
  const reduceMotion = useReducedMotion();
  const Tag = as as any;
  const words = text.trim().split(/\s+/);

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`}>
          <motion.span
            className="text-reveal-word"
            aria-hidden="true"
            initial={reduceMotion ? false : { opacity: 0, filter: 'blur(8px)', y: 12 }}
            animate={isInView || reduceMotion ? { opacity: 1, filter: 'blur(0px)', y: 0 } : {}}
            transition={{
              duration: reduceMotion ? 0 : duration,
              delay: reduceMotion ? 0 : delay + index * stagger,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {word}
          </motion.span>
          {index < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </Tag>
  );
}
