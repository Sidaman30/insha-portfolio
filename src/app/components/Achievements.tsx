'use client';

import { useLang } from '../context/LangContext';
import RevealWrapper from './RevealWrapper';

const GrainlineSVG = () => (
  <svg
    className="grainline"
    viewBox="0 0 14 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M7 1V13M7 1L4.5 3.5M7 1L9.5 3.5M7 13L4.5 10.5M7 13L9.5 10.5"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function Achievements() {
  const { c } = useLang();
  const { achievements } = c;

  return (
    <section id="achievements">
      <div className="wrap">
        <RevealWrapper className="section-head">
          <div className="eyebrow">{achievements.eyebrow}</div>
          <h2>{achievements.heading}</h2>
        </RevealWrapper>

        <div className="ach-grid">
          {achievements.items.map((item, idx) => (
            <RevealWrapper key={idx} className="ach-card">
              <div className="ach-icon">
                <GrainlineSVG />
              </div>
              <div className="ach-year">{item.year}</div>
              <p className="ach-text">{item.text}</p>
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
