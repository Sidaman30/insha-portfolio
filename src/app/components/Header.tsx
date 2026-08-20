'use client';

import { useLang } from '../context/LangContext';

export default function Header() {
  const { lang, setLang, c } = useLang();

  return (
    <header className="site">
      <div className="wrap nav-row">
        <div className="brandmark">
          Rincawani Sidabalok
          <small>{c.nav.role}</small>
        </div>

        <nav className="links" aria-label="Main navigation">
          <a href="#about">{c.nav.about}</a>
          <a href="#portfolio">{c.nav.portfolio}</a>
          <a href="#experience">{c.nav.experience}</a>
          <a href="#contact">{c.nav.contact}</a>
        </nav>

        <div className="lang-toggle" role="group" aria-label="Language">
          <button
            id="lang-en"
            type="button"
            className={lang === 'en' ? 'active' : ''}
            onClick={() => setLang('en')}
          >
            EN
          </button>
          <button
            id="lang-id"
            type="button"
            className={lang === 'id' ? 'active' : ''}
            onClick={() => setLang('id')}
          >
            ID
          </button>
        </div>
      </div>
    </header>
  );
}
