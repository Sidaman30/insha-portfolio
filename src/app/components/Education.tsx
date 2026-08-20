'use client';

import { useLang } from '../context/LangContext';
import RevealWrapper from './RevealWrapper';

export default function Education() {
  const { c } = useLang();
  const { education } = c;

  return (
    <section id="education" className="paper-texture">
      <div className="wrap">
        <RevealWrapper className="section-head">
          <div className="eyebrow">{education.eyebrow}</div>
          <h2>{education.heading}</h2>
        </RevealWrapper>

        <div className="edu-grid">
          {education.items.map((item, idx) => (
            <RevealWrapper key={idx} className="edu-card">
              <div className="edu-period">{item.period}</div>
              <div className="edu-degree">{item.degree}</div>
              <div className="edu-org">{item.org}</div>
              {item.bullets.length > 0 && (
                <ul className="edu-bullets">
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
