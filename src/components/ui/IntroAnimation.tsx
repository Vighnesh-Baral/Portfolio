import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const TITLE = 'Portfolio';
const LETTER_IN_STAGGER = 66;
const LETTER_IN_DURATION = 680;
const LETTER_OUT_STAGGER = 42;
const LETTER_OUT_DURATION = 420;

/** sessionStorage key: the intro plays once per browser tab session. */
export const INTRO_SESSION_KEY = 'vb-portfolio-intro-played';

export function markIntroPlayed() {
  try {
    window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
  } catch {
    // Storage can be unavailable (privacy modes); the intro then simply plays.
  }
}

export function hasIntroPlayed() {
  try {
    return window.sessionStorage.getItem(INTRO_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

type Phase = 'idle' | 'in' | 'out' | 'done';

type IntroAnimationProps = {
  onDone: () => void;
};

export default function IntroAnimation({ onDone }: IntroAnimationProps) {
  const [phase, setPhase] = useState<Phase>('idle');
  const [curtainUp, setCurtainUp] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    // Flag the session as soon as the intro starts, so leaving mid-animation
    // or reloading does not replay it.
    markIntroPlayed();

    if (reduceMotion) {
      onDone();
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timers: ReturnType<typeof setTimeout>[] = [];

    timers.push(setTimeout(() => setPhase('in'), 80));
    timers.push(setTimeout(() => setPhase('out'), 1850));
    timers.push(setTimeout(() => setCurtainUp(true), 2350));
    timers.push(setTimeout(() => {
      setPhase('done');
      onDone();
    }, 3410));

    return () => {
      timers.forEach(clearTimeout);
      document.body.style.overflow = previousOverflow;
    };
  }, [onDone, reduceMotion]);

  if (phase === 'done' || reduceMotion) return null;

  return (
    <div className="portfolio-intro" role="status" aria-label="Portfolio. Vighnesh Baral.">
      <div
        className={`portfolio-intro-curtain${curtainUp ? ' is-retracting' : ''}`}
        aria-hidden="true"
      />

      <div className="portfolio-intro-lockup" aria-hidden="true">
        <div className="portfolio-intro-word">
          {TITLE.split('').map((letter, index) => {
            const isIn = phase === 'in';
            const isOut = phase === 'out';
            const isIdle = phase === 'idle';
            const inDelay = index * LETTER_IN_STAGGER;
            const outDelay = index * LETTER_OUT_STAGGER;

            const opacity = isIdle || isOut ? 0 : isIn ? 1 : 0;
            const blur = isIdle ? 30 : isOut ? 22 : 0;
            const y = isIdle ? 34 : isOut ? -17 : 0;

            const transition = isIn
              ? `opacity ${LETTER_IN_DURATION}ms cubic-bezier(0.16,1,0.3,1) ${inDelay}ms, filter ${LETTER_IN_DURATION}ms cubic-bezier(0.16,1,0.3,1) ${inDelay}ms, transform ${LETTER_IN_DURATION}ms cubic-bezier(0.16,1,0.3,1) ${inDelay}ms`
              : isOut
                ? `opacity ${LETTER_OUT_DURATION}ms cubic-bezier(0.4,0,1,1) ${outDelay}ms, filter ${LETTER_OUT_DURATION}ms cubic-bezier(0.4,0,1,1) ${outDelay}ms, transform ${LETTER_OUT_DURATION}ms cubic-bezier(0.4,0,1,1) ${outDelay}ms`
                : 'none';

            return (
              <span
                key={`${letter}-${index}`}
                style={{
                  opacity,
                  filter: `blur(${blur}px)`,
                  transform: `translate3d(0, ${y}px, 0)`,
                  transition,
                }}
              >
                {letter}
              </span>
            );
          })}
        </div>

        <div className={`portfolio-intro-name${phase === 'in' ? ' is-visible' : ''}${phase === 'out' ? ' is-leaving' : ''}`}>
          Vighnesh Baral
        </div>
      </div>
    </div>
  );
}
