'use client';

import { useLang } from '../context/LangContext';
import RevealWrapper from './RevealWrapper';

export default function Skills() {
  const { c } = useLang();
  const { skills } = c;

  return (
    <section id="skills">
      <div className="wrap">
        <RevealWrapper className="section-head">
          <div className="eyebrow">{skills.eyebrow}</div>
          <h2>{skills.heading}</h2>
        </RevealWrapper>

        <div className="skills-cats">
          {skills.categories.map((cat, idx) => (
            <RevealWrapper key={idx}>
              <div className="skill-cat-name">{cat.name}</div>
              <div className="skill-chip-row">
                {cat.items.map((item, ii) => (
                  <span key={ii} className="skill-chip">{item}</span>
                ))}
              </div>
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
