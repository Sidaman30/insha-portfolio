'use client';

import { useLang } from '../context/LangContext';
import RevealWrapper from './RevealWrapper';

export default function About() {
  const { c } = useLang();
  const { about } = c;

  return (
    <section id="about">
      <div className="wrap">
        <RevealWrapper className="section-head">
          <div className="eyebrow">{about.eyebrow}</div>
          <h2>{about.heading}</h2>
        </RevealWrapper>

        <div className="about-grid">
          <RevealWrapper className="about-bio">
            {about.bio.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </RevealWrapper>

          <RevealWrapper className="spec-sheet">
            <div className="spec-title">{about.specTitle}</div>
            {about.specs.map((spec, i) => (
              <div className="spec-row" key={i}>
                <span className="k">{spec.k}</span>
                <span className="v">{spec.v}</span>
              </div>
            ))}
          </RevealWrapper>
        </div>
      </div>
    </section>
  );
}
