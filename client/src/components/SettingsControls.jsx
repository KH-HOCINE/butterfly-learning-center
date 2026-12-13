import React, { useEffect, useRef, useState } from 'react';
import { Globe, Sun, Moon, Check } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import { LANGUAGES } from '../i18n/translations';
import './SettingsControls.css';

const SettingsControls = () => {
  const { lang, setLang, theme, toggleTheme, t } = useSettings();
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  // Ferme le menu au clic extérieur ou avec Échap
  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const current = LANGUAGES.find((l) => l.code === lang);
  const isDark = theme === 'dark';

  return (
    <div className="settings-controls">
      <div className="lang-menu" ref={menuRef}>
        <button
          type="button"
          className="settings-btn"
          onClick={() => setOpen((v) => !v)}
          aria-label={t('ui.language')}
          aria-haspopup="menu"
          aria-expanded={open}
        >
          <Globe size={18} />
          <span>{current?.short}</span>
        </button>

        {open && (
          <div className="lang-list" role="menu">
            {LANGUAGES.map(({ code, label }) => (
              <button
                key={code}
                type="button"
                role="menuitemradio"
                aria-checked={code === lang}
                className={`lang-option${code === lang ? ' active' : ''}`}
                onClick={() => {
                  setLang(code);
                  setOpen(false);
                }}
              >
                <span>{label}</span>
                {code === lang && <Check size={16} />}
              </button>
            ))}
          </div>
        )}
      </div>

      <button
        type="button"
        className="settings-btn icon-only"
        onClick={toggleTheme}
        aria-label={isDark ? t('ui.lightMode') : t('ui.darkMode')}
        title={isDark ? t('ui.lightMode') : t('ui.darkMode')}
      >
        {isDark ? <Sun size={18} /> : <Moon size={18} />}
      </button>
    </div>
  );
};

export default SettingsControls;
