import { useCallback, useEffect, useMemo, useState } from 'react';

import { LangContext } from './lang-context';
import { getStoredLang, setStoredLang } from './lang-storage';
import type { LangContextType, SupportedLang } from './types';

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<SupportedLang>(getStoredLang);

  const setLang = useCallback((newLang: SupportedLang) => {
    setStoredLang(newLang);
    setLangState(newLang);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo<LangContextType>(() => ({ lang, setLang }), [lang, setLang]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}
