'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useLang } from '../context/LangContext';
import RevealWrapper from './RevealWrapper';

function ImageSlider({ images, title }: { images: string[]; title: string }) {
  const [current, setCurrent] = useState(0);

  if (images.length === 0) {
    return (
      <div className="placeholder-piece">
        photo coming soon
      </div>
    );
  }

  if (images.length === 1) {
    return (
      <div className="piece-img-wrap single">
        <Image
          src={images[0]}
          alt={title}
          fill
          sizes="(max-width: 760px) 100vw, 50vw"
          style={{ objectFit: 'contain', objectPosition: 'center center' }}
        />
      </div>
    );
  }

  const next = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrent((p) => (p === images.length - 1 ? 0 : p + 1));
  };
  
  const prev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrent((p) => (p === 0 ? images.length - 1 : p - 1));
  };

  return (
    <div className="slider-container">
      <div 
        className="slider-track" 
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {images.map((src, i) => (
          <div key={i} className="slider-slide piece-img-wrap">
            <Image
              src={src}
              alt={`${title} — view ${i + 1}`}
              fill
              sizes="(max-width: 760px) 100vw, 50vw"
              style={{ objectFit: 'contain', objectPosition: 'center center' }}
            />
          </div>
        ))}
      </div>
      
      <button className="slider-btn prev" onClick={prev} aria-label="Previous view">‹</button>
      <button className="slider-btn next" onClick={next} aria-label="Next view">›</button>
      
      <div className="slider-dots">
        {images.map((_, i) => (
          <button
            key={i}
            className={`slider-dot ${i === current ? 'active' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              setCurrent(i);
            }}
            aria-label={`Go to view ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function Portfolio() {
  const { c } = useLang();
  const { portfolio } = c;

  return (
    <section id="portfolio" className="paper-texture">
      <div className="wrap">
        <RevealWrapper className="section-head">
          <div className="eyebrow">{portfolio.eyebrow}</div>
          <h2>{portfolio.heading}</h2>
          <p className="sub">{portfolio.sub}</p>
        </RevealWrapper>

        <div className="portfolio-grid">
          {portfolio.items.map((item, idx) => {
            const imgs = item.images ?? [];
            return (
              <RevealWrapper key={idx} as="article" className="piece">
                
                {/* Unified Slider Component */}
                <div className="piece-photos">
                  <ImageSlider images={imgs} title={item.title} />
                </div>

                <div className="piece-body">
                  <div className="piece-top">
                    <span className="piece-num">{String(idx + 1).padStart(2, '0')}</span>
                    <span className="piece-year">{item.year}</span>
                  </div>
                  <h3 className="piece-title">{item.title}</h3>
                  <p className="piece-desc">{item.desc}</p>
                  <div className="tag-row">
                    {item.fabrics.map((f, fi) => (
                      <span key={fi} className="tag fabric">{f}</span>
                    ))}
                    <span className="tag">{item.technique}</span>
                  </div>
                </div>
              </RevealWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}
