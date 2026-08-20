'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { CONTENT, SiteContent } from '../lib/content';

type Lang = 'en' | 'id';

interface LangContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  c: SiteContent;
}

const LangContext = createContext<LangContextValue | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('en');
  return (
    <LangContext.Provider value={{ lang, setLang, c: CONTENT[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside LangProvider');
  return ctx;
}
