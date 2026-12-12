import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { colors, spacing } from '../theme';
import { useApp } from '../context/AppContext';
import { Button, Input } from '../components/ui';

function useFinish(navigation, route) {
  return () => {
    const redirect = route.params?.redirect;
    if (redirect) navigation.replace(redirect);
    else navigation.goBack();
  };
}

export function LoginScreen({ navigation, route }) {
  const { login } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const finish = useFinish(navigation, route);

  const submit = () => {
    const res = login(email.trim(), password);
    if (!res.ok) return setError(res.error);
    finish();
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Iniciar sessão</Text>
        <Text style={styles.subtitle}>Aceda à sua conta para comprar e vender.</Text>
        <Input
          label="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          placeholder="nome@exemplo.com"
        />
        <Input
          label="Palavra-passe"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholder="••••••"
          error={error}
        />
        <Button title="Entrar" onPress={submit} style={{ marginTop: spacing.sm }} />
        <Pressable
          onPress={() => navigation.replace('Register', route.params)}
          style={{ marginTop: spacing.lg }}
        >
          <Text style={styles.link}>Não tem conta? Criar conta</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

export function RegisterScreen({ navigation, route }) {
  const { register } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const finish = useFinish(navigation, route);

  const submit = () => {
    const res = register(name.trim(), email.trim(), password);
    if (!res.ok) return setError(res.error);
    finish();
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Criar conta</Text>
        <Text style={styles.subtitle}>Registe-se gratuitamente.</Text>
        <Input label="Nome" value={name} onChangeText={setName} placeholder="O seu nome" />
        <Input
          label="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          placeholder="nome@exemplo.com"
        />
        <Input
          label="Palavra-passe"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholder="Mínimo 6 caracteres"
          error={error}
        />
        <Button title="Criar conta" onPress={submit} style={{ marginTop: spacing.sm }} />
        <Pressable
          onPress={() => navigation.replace('Login', route.params)}
          style={{ marginTop: spacing.lg }}
        >
          <Text style={styles.link}>Já tem conta? Iniciar sessão</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.xl, paddingTop: spacing.xl * 2 },
  title: { fontSize: 26, fontWeight: '700', color: colors.text },
  subtitle: { fontSize: 15, color: colors.textMuted, marginTop: 4, marginBottom: spacing.xl },
  link: { color: colors.primary, textAlign: 'center', fontSize: 15, fontWeight: '500' },
});
