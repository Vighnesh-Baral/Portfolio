import { useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check, ChevronDown, Workflow } from 'lucide-react';

type WorkflowStep = {
  number: string;
  title: string;
  description: string;
};

type WorkflowExplorerProps = {
  steps: WorkflowStep[];
  projectTitle: string;
};

export default function WorkflowExplorer({
  steps,
  projectTitle,
}: WorkflowExplorerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const activeStep = steps[activeIndex];

  if (!steps.length || !activeStep) return null;

  const selectStep = (index: number) => {
    setActiveIndex(Math.max(0, Math.min(index, steps.length - 1)));
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      event.preventDefault();
      selectStep((index + 1) % steps.length);
    }
    if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      event.preventDefault();
      selectStep((index - 1 + steps.length) % steps.length);
    }
    if (event.key === 'Home') {
      event.preventDefault();
      selectStep(0);
    }
    if (event.key === 'End') {
      event.preventDefault();
      selectStep(steps.length - 1);
    }
  };

  const progress = ((activeIndex + 1) / steps.length) * 100;

  return (
    <div className="workflow-explorer">
      <div className="workflow-step-selector" role="tablist" aria-label={`${projectTitle} workflow stages`} aria-orientation="vertical">
        {steps.map((step, index) => {
          const isActive = activeIndex === index;
          const isComplete = index < activeIndex;

          return (
            <button
              key={step.number}
              id={`workflow-tab-${index}`}
              className={`workflow-step-option${isActive ? ' is-active' : ''}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls="workflow-stage-panel"
              tabIndex={isActive ? 0 : -1}
              onClick={() => selectStep(index)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              <span className={`workflow-step-number${isActive ? ' is-active' : ''}${isComplete ? ' is-complete' : ''}`}>
                {isComplete ? <Check size={13} /> : step.number}
              </span>
              <span className="workflow-step-option-copy">
                <strong>{step.title}</strong>
                <small>{step.description}</small>
              </span>
              <ChevronDown className="workflow-step-chevron" size={15} />
            </button>
          );
        })}
      </div>

      <div className="workflow-stage-console">
        <div className="workflow-console-topbar">
          <div className="workflow-window-controls" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="workflow-console-title">
            <Workflow size={13} />
            {projectTitle} / WORKFLOW
          </span>
          <span className="workflow-console-index">
            {String(activeIndex + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}
          </span>
        </div>

        <div
          id="workflow-stage-panel"
          className="workflow-console-content"
          role="tabpanel"
          aria-labelledby={`workflow-tab-${activeIndex}`}
          tabIndex={0}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeStep.number}
              initial={reduceMotion ? false : { opacity: 0, y: 12, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -8, filter: 'blur(3px)' }}
              transition={{ duration: reduceMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="workflow-stage-label">
                <span>SELECTED PROCESS STAGE</span>
                <span className="workflow-stage-status"><i /> STAGE {activeStep.number}</span>
              </div>
              <h3>{activeStep.title}</h3>
              <p className="workflow-stage-description">{activeStep.description}</p>

              <div className="workflow-stage-map" aria-label="Workflow sequence">
                <span className="workflow-map-label">PROCESS MAP</span>
                <div className="workflow-map-track">
                  {steps.map((step, index) => (
                    <div className={`workflow-map-node${index === activeIndex ? ' is-current' : ''}${index < activeIndex ? ' is-done' : ''}`} key={step.number}>
                      <span>{index < activeIndex ? <Check size={11} /> : step.number}</span>
                      <small>{step.title}</small>
                    </div>
                  ))}
                </div>
              </div>

              <div className="workflow-stage-footer">
                <div>
                  <span>SEQUENCE POSITION</span>
                  <strong>{activeIndex + 1} of {steps.length} stages</strong>
                </div>
                <div className="workflow-progress-track" aria-label={`${Math.round(progress)} percent through the workflow sequence`}>
                  <motion.span
                    initial={false}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: reduceMotion ? 0 : 0.4, ease: 'easeOut' }}
                  />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="workflow-console-hint">
          <span>Choose a stage to explore the process</span>
          <span>INTERACTIVE OVERVIEW <ArrowRight size={12} /></span>
        </div>
      </div>
    </div>
  );
}
