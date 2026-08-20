'use client';

import { useLang } from '../context/LangContext';
import RevealWrapper from './RevealWrapper';

export default function Hero() {
  const { c } = useLang();

  return (
    <section className="hero paper-texture">
      <div className="wrap hero-grid">
        <RevealWrapper>
          <div className="eyebrow">{c.hero.eyebrow}</div>
          <h1>
            Rincawani
            <br />
            Sidabalok
          </h1>
          <p className="role">{c.hero.role}</p>
          <p className="tagline">{c.hero.tagline}</p>
          <div className="cta-row">
            <a href="#portfolio" className="btn" id="hero-cta-primary">
              {c.hero.ctaPrimary}
            </a>
            <a href="#contact" className="btn btn-ghost" id="hero-cta-secondary">
              {c.hero.ctaSecondary}
            </a>
          </div>
        </RevealWrapper>

        <div className="hero-photo">
          <div className="frame">
            <div className="tape" />
            <div className="hero-img-wrap" style={{ position: 'relative', width: '100%', height: '460px' }}>
              <img
                src="/hero-new.png"
                alt="Rincawani Sidabalok"
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }}
              />
            </div>
            <div className="cap">
              <span>{c.hero.capLeft}</span>
              <span>2025</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
