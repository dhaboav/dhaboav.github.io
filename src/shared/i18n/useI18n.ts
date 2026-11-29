import { useContext } from 'react';

import en from '@resources/ui/en.json';
import id from '@resources/ui/id.json';

import { appData } from '@/shared/data';

import { LangContext } from './lang-context';

const locales = { en, id } as const;

export function useI18n() {
  const context = useContext(LangContext);

  if (!context) {
    throw new Error('useI18n must be used inside a LangProvider');
  }

  const { lang, setLang } = context;
  return {
    lang,
    setLang,
    ui: locales[lang],
    data: appData[lang],
  };
}
