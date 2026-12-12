import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { colors, radius, spacing } from '../theme';
import { CATEGORIES } from '../data/mock';
import { useApp } from '../context/AppContext';
import { Button, EmptyState, Input } from '../components/ui';

const CONDITIONS = ['Novo', 'Usado'];
const EMPTY = { title: '', price: '', category: '', condition: 'Usado', location: '', phone: '', description: '' };

export default function SellScreen({ navigation }) {
  const { user, addProduct } = useApp();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  if (!user) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <EmptyState
          icon="pricetag-outline"
          title="Venda os seus produtos"
          subtitle="Inicie sessão para publicar um anúncio."
          action={<Button title="Iniciar sessão" onPress={() => navigation.navigate('Login')} />}
        />
      </View>
    );
  }

  const set = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));

  const submit = () => {
    const e = {};
    if (form.title.trim().length < 3) e.title = 'Título muito curto.';
    if (!form.price || isNaN(Number(form.price)) || Number(form.price) <= 0)
      e.price = 'Indique um preço válido.';
    if (!form.category) e.category = 'Escolha uma categoria.';
    if (!form.location.trim()) e.location = 'Indique a localização.';
    if (form.description.trim().length < 10) e.description = 'Descreva melhor o produto.';
    setErrors(e);
    if (Object.keys(e).length) return;

    const product = addProduct({ ...form, title: form.title.trim() });
    setForm(EMPTY);
    Alert.alert('Publicado', 'O seu anúncio já está visível.', [
      { text: 'Ver anúncio', onPress: () => navigation.navigate('ProductDetail', { id: product.id }) },
    ]);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={{ padding: spacing.lg }} keyboardShouldPersistTaps="handled">
        <Input
          label="Título"
          value={form.title}
          onChangeText={set('title')}
          placeholder="Ex.: Smartphone 128GB"
          error={errors.title}
        />
        <Input
          label="Preço (Kz)"
          value={form.price}
          onChangeText={(v) => set('price')(v.replace(/[^0-9.]/g, ''))}
          keyboardType="numeric"
          placeholder="0"
          error={errors.price}
        />

        <Text style={styles.label}>Categoria</Text>
        <View style={styles.wrap}>
          {CATEGORIES.filter((c) => c.id !== 'all').map((c) => {
            const active = form.category === c.id;
            return (
              <Pressable
                key={c.id}
                onPress={() => set('category')(c.id)}
                style={[styles.chip, active && styles.chipActive]}
              >
                <Text style={[styles.chipText, active && { color: '#fff' }]}>{c.name}</Text>
              </Pressable>
            );
          })}
        </View>
        {errors.category ? <Text style={styles.error}>{errors.category}</Text> : null}

        <Text style={[styles.label, { marginTop: spacing.md }]}>Estado</Text>
        <View style={styles.wrap}>
          {CONDITIONS.map((c) => {
            const active = form.condition === c;
            return (
              <Pressable
                key={c}
                onPress={() => set('condition')(c)}
                style={[styles.chip, active && styles.chipActive]}
              >
                <Text style={[styles.chipText, active && { color: '#fff' }]}>{c}</Text>
              </Pressable>
            );
          })}
        </View>

        <Input
          label="Localização"
          value={form.location}
          onChangeText={set('location')}
          placeholder="Ex.: Luanda, Talatona"
          error={errors.location}
          style={{ marginTop: spacing.md }}
        />
        <Input
          label="Telefone de contacto"
          value={form.phone}
          onChangeText={set('phone')}
          keyboardType="phone-pad"
          placeholder="9XXXXXXXX"
          maxLength={9}
        />
        <Input
          label="Descrição"
          value={form.description}
          onChangeText={set('description')}
          placeholder="Detalhes, estado, acessórios incluídos..."
          multiline
          error={errors.description}
        />

        <Text style={styles.hint}>
          Nesta versão MVP é atribuída uma imagem de exemplo ao anúncio.
        </Text>

        <Button title="Publicar anúncio" onPress={submit} style={{ marginTop: spacing.md }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 14, fontWeight: '500', color: colors.text, marginBottom: 6 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.chip,
  },
  chipActive: { backgroundColor: colors.primary },
  chipText: { fontSize: 13, fontWeight: '500', color: colors.text },
  error: { color: colors.danger, fontSize: 13, marginTop: 4 },
  hint: { fontSize: 12, color: colors.textMuted },
});
