import { useState } from 'react';
import { Modal } from './ui';
import { RELOCATION_NOTE } from '../config';

type PathKey = 'care' | 'job';

const PATHS: Record<PathKey, { label: string; questions: string[] }> = {
  care: {
    label: 'I am looking for care services',
    questions: [
      'Are you a Utah resident?',
      'Does the person who needs support have a developmental disability?',
      'Are you looking for ongoing support (not emergency help)?',
    ],
  },
  job: {
    label: 'I want to apply as a Caregiver',
    questions: [
      'Are you 18 years old or older?',
      'Are you authorized to work in the United States?',
      'Are you willing to complete a background check?',
      'Are you able to work in Utah?',
    ],
  },
};

export default function Screening({ onClose, onGo }: { onClose: () => void; onGo: (id: string) => void }) {
  const [path, setPath] = useState<PathKey | null>(null);
  const [answers, setAnswers] = useState<boolean[]>([]);

  const questions = path ? PATHS[path].questions : [];
  const done = path !== null && answers.length === questions.length;
  const allYes = answers.every(Boolean);
  const reset = () => {
    setPath(null);
    setAnswers([]);
  };

  return (
    <Modal title="Self-screening" onClose={onClose}>
      {path === null && (
        <div className="stack">
          <p>Please choose one option:</p>
          {(Object.keys(PATHS) as PathKey[]).map((k) => (
            <button key={k} className="btn btn-outline block-btn" onClick={() => setPath(k)}>
              {PATHS[k].label}
            </button>
          ))}
        </div>
      )}

      {path !== null && !done && (
        <div className="stack">
          <p className="muted small">
            Question {answers.length + 1} of {questions.length}
          </p>
          <h3>{questions[answers.length]}</h3>
          <div className="row">
            <button className="btn" onClick={() => setAnswers((a) => [...a, true])}>
              Yes
            </button>
            <button className="btn btn-outline" onClick={() => setAnswers((a) => [...a, false])}>
              No
            </button>
          </div>
          <button className="link-btn" onClick={reset}>
            Start over
          </button>
        </div>
      )}

      {path !== null && done && (
        <div className="stack">
          <h3>{allYes ? 'Thank you for your answers' : 'Thank you. Please read this note'}</h3>
          {path === 'care' && allYes && (
            <p>Based on your answers, our services may be a good fit. Please contact us to talk about next steps.</p>
          )}
          {path === 'job' && allYes && (
            <p>Based on your answers, you can go ahead and apply for the Caregiver position.</p>
          )}
          {!allYes && (
            <>
              <p>
                Some of your answers may not match what is needed right now. You are still welcome to contact us with
                questions.
              </p>
              {path === 'care' && !answers[0] && <p>{RELOCATION_NOTE}</p>}
              {path === 'care' && !answers[2] && <p>If this is an emergency, please call 911 right away.</p>}
            </>
          )}
          <p className="notice-small">
            This is a preliminary screening only. It is not an official eligibility determination.
          </p>
          <div className="row">
            {path === 'job' && allYes ? (
              <button className="btn" onClick={() => onGo('careers')}>
                Go to Careers
              </button>
            ) : (
              <button className="btn" onClick={() => onGo('contact')}>
                Go to Contact
              </button>
            )}
            <button className="btn btn-outline" onClick={reset}>
              Start over
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}
