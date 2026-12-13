import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import translations, { LOCALES } from '../i18n/translations';

const SettingsContext = createContext(null);

const readStorage = (key) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

const writeStorage = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* stockage indisponible : on ignore */
  }
};

const getInitialLang = () => {
  const saved = readStorage('lang');
  return saved && translations[saved] ? saved : 'fr'; // français par défaut
};

const getInitialTheme = () => {
  const saved = readStorage('theme');
  if (saved === 'light' || saved === 'dark') return saved;
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

export const SettingsProvider = ({ children }) => {
  const [lang, setLang] = useState(getInitialLang);
  const [theme, setTheme] = useState(getInitialTheme);

  // Langue : attribut lang + sens d'écriture (RTL pour l'arabe)
  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    writeStorage('lang', lang);
  }, [lang]);

  // Thème : attribut data-theme lu par theme.css
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    writeStorage('theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  }, []);

  const t = useCallback(
    (key) => translations[lang][key] ?? translations.fr[key] ?? key,
    [lang]
  );

  // Traduit une catégorie d'annonce (Information / Urgent / Inscription).
  // Une catégorie inconnue est affichée telle quelle.
  const tCategory = useCallback(
    (category) => {
      const name = category || 'Information';
      const key = `cat.${name.toLowerCase()}`;
      const label = translations[lang][key];
      return label ?? name;
    },
    [lang]
  );

  const formatDate = useCallback(
    (date) => new Date(date).toLocaleDateString(LOCALES[lang]),
    [lang]
  );

  const value = useMemo(
    () => ({ lang, setLang, theme, toggleTheme, t, tCategory, formatDate }),
    [lang, theme, toggleTheme, t, tCategory, formatDate]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
};

export const useSettings = () => {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings doit être utilisé dans <SettingsProvider>');
  return ctx;
};
