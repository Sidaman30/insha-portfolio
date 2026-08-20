'use client';

import { useLang } from '../context/LangContext';
import RevealWrapper from './RevealWrapper';

export default function Experience() {
  const { c } = useLang();
  const { experience } = c;

  return (
    <section id="experience">
      <div className="wrap">
        <RevealWrapper className="section-head">
          <div className="eyebrow">{experience.eyebrow}</div>
          <h2>{experience.heading}</h2>
        </RevealWrapper>

        <div className="timeline">
          {experience.items.map((item, idx) => (
            <RevealWrapper key={idx} className="t-item">
              <div className="t-period">{item.period}</div>
              <div className="t-role">{item.role}</div>
              <div className="t-org">{item.org}</div>
              {item.bullets.length > 0 && (
                <ul className="t-bullets">
                  {item.bullets.map((b, bi) => (
                    <li key={bi}>{b}</li>
                  ))}
                </ul>
              )}
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
