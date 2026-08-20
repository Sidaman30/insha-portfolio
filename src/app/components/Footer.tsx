'use client';

import { useLang } from '../context/LangContext';

export default function Footer() {
  const { c } = useLang();
  const { contact } = c;

  return (
    <footer className="site" id="contact">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <h2>{contact.heading}</h2>
            <p className="foot-blurb">{contact.blurb}</p>
          </div>

          <div>
            <div className="contact-label">{contact.label}</div>
            <ul className="contact-list">
              <li>
                <span className="k">{contact.phoneLabel}</span>
                <a href="tel:+6281269811362">+62 812-6981-1362</a>
              </li>
              <li>
                <span className="k">{contact.emailLabel}</span>
                <a href="mailto:rincairc@gmail.com">rincairc@gmail.com</a>
              </li>
              <li>
                <span className="k">LinkedIn</span>
                <a href="https://www.linkedin.com/in/rincawani-sidabalok-33475542b/" target="_blank" rel="noopener noreferrer">Rincawani Sidabalok</a>
              </li>
              <li>
                <span className="k">{contact.locationLabel}</span>
                <span>{contact.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="foot-bottom">
          <span>{contact.footNote}</span>
          <span>&copy; 2026 Rincawani Sidabalok</span>
        </div>
      </div>
    </footer>
  );
}
