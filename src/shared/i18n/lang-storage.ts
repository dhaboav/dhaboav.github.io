import { type SupportedLang, languages } from './types';

const LANG_KEY = 'app_lang';
const DEFAULT_LANG: SupportedLang = 'en';
const SUPPORTED_LANGS = new Set<string>(languages.map(({ label }) => label));

export function getStoredLang(): SupportedLang {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    return isSupportedLang(saved) ? saved : DEFAULT_LANG;
  } catch {
    return DEFAULT_LANG;
  }
}

export function setStoredLang(lang: SupportedLang): void {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    // Storage may be unavailable.
  }
}

// Helper
function isSupportedLang(value: string | null): value is SupportedLang {
  return value !== null && SUPPORTED_LANGS.has(value);
}
