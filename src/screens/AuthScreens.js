import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { radius, spacing } from '../theme';
import { useApp } from '../context/AppContext';
import { useSettings, useThemedStyles } from '../context/SettingsContext';
import { useStatus } from '../context/StatusContext';
import { useResponsive } from '../hooks/useResponsive';
import { Button, Card, Container, IconCircle, Input, Screen } from '../components/ui';
import { QuickToggles } from '../components/Preferences';

function useFinish(navigation, route) {
  return () => {
    const redirect = route.params?.redirect;
    if (redirect) navigation.replace(redirect);
    else if (navigation.canGoBack()) navigation.goBack();
    else navigation.navigate('Tabs');
  };
}

function AuthLayout({ icon, title, subtitle, children }) {
  const { gutter, isWide } = useResponsive();
  const styles = useThemedStyles(makeStyles);
  return (
    <Screen>
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={[styles.scroll, { padding: gutter }, isWide && { justifyContent: 'center' }]}
        keyboardShouldPersistTaps="handled"
      >
        <Container maxWidth={460}>
          <View style={styles.toggles}>
            <QuickToggles />
          </View>
          <Card style={isWide ? { padding: spacing.xxl } : { borderWidth: 0, backgroundColor: 'transparent', padding: 0 }}>
            <IconCircle name={icon} size={28} box={56} />
            <Text style={[styles.title, { marginTop: spacing.lg }]}>{title}</Text>
            <Text style={styles.subtitle}>{subtitle}</Text>
            {children}
          </Card>
        </Container>
      </ScrollView>
    </KeyboardAvoidingView>
    </Screen>
  );
}

export function LoginScreen({ navigation, route }) {
  const { login } = useApp();
  const { t } = useSettings();
  const status = useStatus();
  const styles = useThemedStyles(makeStyles);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const finish = useFinish(navigation, route);

  const submit = () => {
    const res = login(email.trim(), password);
    if (!res.ok) {
      status.error({ title: t('auth.error.title'), message: t(res.error) });
      return;
    }
    finish();
    status.success({
      title: t('auth.welcome.title'),
      message: t('auth.welcome.message', { name: res.user.name }),
    });
  };

  return (
    <AuthLayout icon="log-in-outline" title={t('auth.login.title')} subtitle={t('auth.login.subtitle')}>
      <Input
        label={t('auth.email')}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        placeholder="nome@exemplo.co.mz"
      />
      <Input
        label={t('auth.password')}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        placeholder="••••••"
        onSubmitEditing={submit}
      />
      <Button title={t('auth.login.button')} onPress={submit} style={{ marginTop: spacing.sm }} />
      <Pressable
        onPress={() => navigation.replace('Register', route.params)}
        style={{ marginTop: spacing.lg }}
      >
        <Text style={styles.link}>{t('auth.login.toRegister')}</Text>
      </Pressable>
    </AuthLayout>
  );
}

export function RegisterScreen({ navigation, route }) {
  const { register } = useApp();
  const { t } = useSettings();
  const status = useStatus();
  const styles = useThemedStyles(makeStyles);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const finish = useFinish(navigation, route);

  const submit = () => {
    const res = register(name.trim(), email.trim(), password);
    if (!res.ok) {
      status.error({ title: t('auth.error.title'), message: t(res.error) });
      return;
    }
    finish();
    status.success({
      title: t('auth.registered.title'),
      message: t('auth.registered.message', { name: res.user.name }),
    });
  };

  return (
    <AuthLayout
      icon="person-add-outline"
      title={t('auth.register.title')}
      subtitle={t('auth.register.subtitle')}
    >
      <Input label={t('auth.name')} value={name} onChangeText={setName} placeholder={t('auth.namePh')} />
      <Input
        label={t('auth.email')}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        placeholder="nome@exemplo.co.mz"
      />
      <Input
        label={t('auth.password')}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        placeholder={t('auth.passwordPh')}
        onSubmitEditing={submit}
      />
      <Button title={t('auth.register.button')} onPress={submit} style={{ marginTop: spacing.sm }} />
      <Pressable
        onPress={() => navigation.replace('Login', route.params)}
        style={{ marginTop: spacing.lg }}
      >
        <Text style={styles.link}>{t('auth.register.toLogin')}</Text>
      </Pressable>
    </AuthLayout>
  );
}

const makeStyles = (c) =>
  StyleSheet.create({
    scroll: { flexGrow: 1 },
    toggles: { alignItems: 'flex-end', marginBottom: spacing.lg },
    title: { fontSize: 26, fontWeight: '700', color: c.text },
    subtitle: { fontSize: 15, color: c.textDim, marginTop: 6, marginBottom: spacing.xl },
    link: { color: c.accent1, textAlign: 'center', fontSize: 15, fontWeight: '600' },
  });
