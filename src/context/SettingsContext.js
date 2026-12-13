import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { palettes, formatMZN, formatDate } from '../theme';
import { translations } from '../i18n/translations';

const STORAGE_KEY = '@marketplace/settings';
const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
  const systemScheme = useColorScheme();
  const [themeMode, setThemeMode] = useState('system'); // 'light' | 'dark' | 'system'
  const [language, setLanguage] = useState('pt'); // 'pt' | 'en'
  const [ready, setReady] = useState(false);

  // Carregar preferências guardadas
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (!raw) return;
        const saved = JSON.parse(raw);
        if (['light', 'dark', 'system'].includes(saved.themeMode)) setThemeMode(saved.themeMode);
        if (['pt', 'en'].includes(saved.language)) setLanguage(saved.language);
      })
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);

  // Guardar quando mudam
  useEffect(() => {
    if (!ready) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ themeMode, language })).catch(() => {});
  }, [themeMode, language, ready]);

  const scheme = themeMode === 'system' ? (systemScheme === 'dark' ? 'dark' : 'light') : themeMode;
  const colors = palettes[scheme];

  const t = useCallback(
    (key, params) => {
      let str = translations[language]?.[key] ?? translations.pt[key] ?? key;
      if (params) {
        Object.keys(params).forEach((k) => {
          str = str.split(`{${k}}`).join(String(params[k]));
        });
      }
      return str;
    },
    [language]
  );

  const value = useMemo(
    () => ({
      ready,
      themeMode,
      setThemeMode,
      scheme,
      isDark: scheme === 'dark',
      colors,
      language,
      setLanguage,
      t,
      formatPrice: (v) => formatMZN(v, language),
      formatDate: (iso) => formatDate(iso, language),
    }),
    [ready, themeMode, scheme, colors, language, t]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings deve ser usado dentro de SettingsProvider');
  return ctx;
}

// Cria estilos dependentes do tema: const styles = useThemedStyles(makeStyles)
export function useThemedStyles(factory) {
  const { colors } = useSettings();
  return useMemo(() => factory(colors), [factory, colors]);
}
