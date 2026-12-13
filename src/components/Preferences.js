import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { radius, spacing } from '../theme';
import { useSettings, useThemedStyles } from '../context/SettingsContext';
import { Card, SectionTitle, Segmented } from './ui';

// Botões rápidos (tema e idioma) para cabeçalhos
export function QuickToggles() {
  const { colors, isDark, setThemeMode, language, setLanguage } = useSettings();
  const styles = useThemedStyles(makeStyles);
  return (
    <View style={styles.quick}>
      <Pressable
        onPress={() => setLanguage(language === 'pt' ? 'en' : 'pt')}
        style={styles.quickBtn}
        accessibilityLabel="Language"
      >
        <Text style={styles.quickText}>{language.toUpperCase()}</Text>
      </Pressable>
      <Pressable
        onPress={() => setThemeMode(isDark ? 'light' : 'dark')}
        style={styles.quickBtn}
        accessibilityLabel="Theme"
      >
        <Ionicons name={isDark ? 'sunny-outline' : 'moon-outline'} size={18} color={colors.text} />
      </Pressable>
    </View>
  );
}

// Painel completo de preferências (usado no Perfil)
export function PreferencesPanel() {
  const { t, themeMode, setThemeMode, language, setLanguage } = useSettings();
  const styles = useThemedStyles(makeStyles);
  return (
    <Card>
      <SectionTitle>{t('settings.title')}</SectionTitle>

      <Text style={styles.label}>{t('settings.appearance')}</Text>
      <Segmented
        value={themeMode}
        onChange={setThemeMode}
        options={[
          { value: 'light', label: t('settings.light') },
          { value: 'dark', label: t('settings.dark') },
          { value: 'system', label: t('settings.system') },
        ]}
      />

      <Text style={[styles.label, { marginTop: spacing.lg }]}>{t('settings.language')}</Text>
      <Segmented
        value={language}
        onChange={setLanguage}
        options={[
          { value: 'pt', label: 'Português' },
          { value: 'en', label: 'English' },
        ]}
      />
    </Card>
  );
}

const makeStyles = (c) =>
  StyleSheet.create({
    quick: { flexDirection: 'row', gap: spacing.sm },
    quickBtn: {
      minWidth: 40,
      height: 40,
      paddingHorizontal: 10,
      borderRadius: radius.md,
      borderWidth: 1,
      borderColor: c.border,
      backgroundColor: c.surface,
      alignItems: 'center',
      justifyContent: 'center',
    },
    quickText: { fontSize: 13, fontWeight: '700', color: c.text },
    label: { fontSize: 13, fontWeight: '500', color: c.textMuted, marginBottom: spacing.sm },
  });
