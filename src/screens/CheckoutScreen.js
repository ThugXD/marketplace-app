import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, formatPrice, radius, spacing } from '../theme';
import { useApp } from '../context/AppContext';
import { Button, Input } from '../components/ui';

const PAYMENTS = [
  { id: 'cash', label: 'Pagamento na entrega', icon: 'cash-outline' },
  { id: 'transfer', label: 'Transferência bancária', icon: 'business-outline' },
  { id: 'mobile', label: 'Pagamento móvel', icon: 'phone-portrait-outline' },
];

export default function CheckoutScreen({ navigation }) {
  const { cartItems, cartTotal, placeOrder, user } = useApp();
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [payment, setPayment] = useState('cash');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const delivery = cartItems.length ? 2500 : 0;

  const submit = () => {
    const e = {};
    if (!name.trim()) e.name = 'Indique o nome.';
    if (!/^\d{9}$/.test(phone.trim())) e.phone = 'Telefone inválido (9 dígitos).';
    if (!address.trim()) e.address = 'Indique a morada de entrega.';
    setErrors(e);
    if (Object.keys(e).length) return;

    setLoading(true);
    setTimeout(() => {
      const order = placeOrder({ name, phone, address, payment, delivery });
      setLoading(false);
      navigation.replace('OrderSuccess', { orderId: order.id });
    }, 800);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={{ padding: spacing.lg }} keyboardShouldPersistTaps="handled">
        <Text style={styles.sectionTitle}>Dados de entrega</Text>
        <Input label="Nome completo" value={name} onChangeText={setName} error={errors.name} />
        <Input
          label="Telefone"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          placeholder="9XXXXXXXX"
          maxLength={9}
          error={errors.phone}
        />
        <Input
          label="Morada"
          value={address}
          onChangeText={setAddress}
          placeholder="Bairro, rua, número"
          error={errors.address}
        />

        <Text style={[styles.sectionTitle, { marginTop: spacing.sm }]}>Método de pagamento</Text>
        {PAYMENTS.map((p) => {
          const active = p.id === payment;
          return (
            <Pressable
              key={p.id}
              onPress={() => setPayment(p.id)}
              style={[styles.option, active && styles.optionActive]}
            >
              <Ionicons name={p.icon} size={20} color={active ? colors.primary : colors.text} />
              <Text style={styles.optionText}>{p.label}</Text>
              <Ionicons
                name={active ? 'radio-button-on' : 'radio-button-off'}
                size={20}
                color={active ? colors.primary : colors.textMuted}
              />
            </Pressable>
          );
        })}

        <Text style={[styles.sectionTitle, { marginTop: spacing.lg }]}>Resumo</Text>
        <View style={styles.summary}>
          {cartItems.map((i) => (
            <View key={i.productId} style={styles.rowBetween}>
              <Text style={styles.muted} numberOfLines={1}>
                {i.qty} x {i.product.title}
              </Text>
              <Text style={styles.value}>{formatPrice(i.product.price * i.qty)}</Text>
            </View>
          ))}
          <View style={styles.rowBetween}>
            <Text style={styles.muted}>Entrega</Text>
            <Text style={styles.value}>{formatPrice(delivery)}</Text>
          </View>
          <View style={[styles.rowBetween, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.total}>{formatPrice(cartTotal + delivery)}</Text>
          </View>
        </View>

        <Button
          title="Confirmar encomenda"
          onPress={submit}
          loading={loading}
          disabled={!cartItems.length}
          style={{ marginTop: spacing.xl }}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  sectionTitle: { fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: spacing.md },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  optionActive: { borderColor: colors.primary },
  optionText: { flex: 1, fontSize: 15, color: colors.text },
  summary: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    gap: spacing.sm,
  },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.md },
  muted: { flex: 1, fontSize: 14, color: colors.textMuted },
  value: { fontSize: 14, color: colors.text },
  totalRow: { borderTopWidth: 1, borderTopColor: colors.border, paddingTop: spacing.sm },
  totalLabel: { fontSize: 16, fontWeight: '600', color: colors.text },
  total: { fontSize: 18, fontWeight: '700', color: colors.primary },
});
