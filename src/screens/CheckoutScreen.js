import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { radius, spacing } from '../theme';
import { CITIES, DELIVERY_FEE, MZ_PHONE_REGEX, PAYMENT_METHODS, localize } from '../data/mock';
import { useApp } from '../context/AppContext';
import { useSettings, useThemedStyles } from '../context/SettingsContext';
import { useStatus } from '../context/StatusContext';
import { useResponsive } from '../hooks/useResponsive';
import { Button, Card, Chip, Container, Input, Screen, SectionTitle } from '../components/ui';

export default function CheckoutScreen({ navigation }) {
  const { cartItems, cartTotal, placeOrder, user } = useApp();
  const { colors, t, language, formatPrice } = useSettings();
  const status = useStatus();
  const { isDesktop, gutter } = useResponsive();
  const styles = useThemedStyles(makeStyles);

  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [address, setAddress] = useState('');
  const [payment, setPayment] = useState('mpesa');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const deliveryFee = cartItems.length ? DELIVERY_FEE : 0;

  const submit = () => {
    const e = {};
    if (!name.trim()) e.name = t('checkout.err.name');
    if (!MZ_PHONE_REGEX.test(phone.replace(/\s/g, ''))) e.phone = t('checkout.err.phone');
    if (!city) e.city = t('checkout.err.city');
    if (!address.trim()) e.address = t('checkout.err.address');
    setErrors(e);
    if (Object.keys(e).length) {
      status.error({
        title: t('checkout.invalid.title'),
        message: t('checkout.invalid.message'),
      });
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const order = placeOrder({
        name,
        phone: phone.replace(/\s/g, ''),
        city,
        address,
        payment,
        deliveryFee,
      });
      setLoading(false);
      navigation.goBack();
      status.success({
        title: t('checkout.success.title'),
        message: t('checkout.success.message', { id: order.id }),
        primary: {
          text: t('checkout.success.orders'),
          onPress: () => navigation.navigate('Orders'),
        },
        secondary: {
          text: t('checkout.success.home'),
          onPress: () => navigation.navigate('Tabs', { screen: 'Home' }),
        },
      });
    }, 700);
  };

  const form = (
    <View style={{ flex: isDesktop ? 1.4 : undefined }}>
      <Card>
        <SectionTitle>{t('checkout.delivery')}</SectionTitle>
        <Input label={t('checkout.name')} value={name} onChangeText={setName} error={errors.name} />
        <Input
          label={t('checkout.phone')}
          value={phone}
          onChangeText={(v) => setPhone(v.replace(/[^0-9\s]/g, ''))}
          keyboardType="phone-pad"
          placeholder="84 123 4567"
          maxLength={11}
          error={errors.phone}
        />
        <Text style={styles.label}>{t('checkout.city')}</Text>
        <View style={styles.wrap}>
          {CITIES.map((c) => (
            <Chip key={c} label={c} active={city === c} onPress={() => setCity(c)} />
          ))}
        </View>
        {errors.city ? <Text style={styles.error}>{errors.city}</Text> : null}
        <Input
          label={t('checkout.address')}
          value={address}
          onChangeText={setAddress}
          placeholder={t('checkout.addressPh')}
          error={errors.address}
          style={{ marginTop: spacing.md }}
        />
      </Card>

      <Card style={{ marginTop: spacing.lg }}>
        <SectionTitle>{t('checkout.payment')}</SectionTitle>
        {PAYMENT_METHODS.map((p) => {
          const active = p.id === payment;
          return (
            <Pressable
              key={p.id}
              onPress={() => setPayment(p.id)}
              style={[styles.option, active && styles.optionActive]}
            >
              <Ionicons
                name={p.icon}
                size={20}
                color={active ? colors.primary : colors.text}
              />
              <Text style={styles.optionText}>{t(`pay.${p.id}`)}</Text>
              <Ionicons
                name={active ? 'radio-button-on' : 'radio-button-off'}
                size={20}
                color={active ? colors.accent1 : colors.textDim}
              />
            </Pressable>
          );
        })}
      </Card>
    </View>
  );

  const summary = (
    <Card style={isDesktop ? { flex: 1 } : { marginTop: spacing.lg }}>
      <SectionTitle>{t('checkout.summary')}</SectionTitle>
      <View style={{ gap: spacing.sm }}>
        {cartItems.map((i) => (
          <View key={i.productId} style={styles.rowBetween}>
            <Text style={styles.muted} numberOfLines={1}>
              {i.qty} x {localize(i.product, language).title}
            </Text>
            <Text style={styles.value}>{formatPrice(i.product.price * i.qty)}</Text>
          </View>
        ))}
        <View style={[styles.rowBetween, styles.divider]}>
          <Text style={styles.muted}>{t('checkout.subtotal')}</Text>
          <Text style={styles.value}>{formatPrice(cartTotal)}</Text>
        </View>
        <View style={styles.rowBetween}>
          <Text style={styles.muted}>{t('checkout.deliveryFee')}</Text>
          <Text style={styles.value}>{formatPrice(deliveryFee)}</Text>
        </View>
        <View style={[styles.rowBetween, styles.divider]}>
          <Text style={styles.totalLabel}>{t('common.total')}</Text>
          <Text style={styles.total}>{formatPrice(cartTotal + deliveryFee)}</Text>
        </View>
      </View>
      <Button
        title={t('checkout.confirm')}
        onPress={submit}
        loading={loading}
        disabled={!cartItems.length}
        style={{ marginTop: spacing.xl }}
      />
    </Card>
  );

  return (
    <Screen>
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={{ padding: gutter }} keyboardShouldPersistTaps="handled">
        <Container maxWidth={isDesktop ? 1100 : 720}>
          {isDesktop ? (
            <View style={{ flexDirection: 'row', gap: spacing.xl, alignItems: 'flex-start' }}>
              {form}
              {summary}
            </View>
          ) : (
            <>
              {form}
              {summary}
            </>
          )}
        </Container>
      </ScrollView>
    </KeyboardAvoidingView>
    </Screen>
  );
}

const makeStyles = (c) =>
  StyleSheet.create({
    label: { fontSize: 13, fontWeight: '500', color: c.textDim, marginBottom: 6 },
    wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
    error: { color: c.accent2, fontSize: 13, marginTop: 4 },
    option: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      borderWidth: 1,
      borderColor: c.border,
      borderRadius: radius.md,
      padding: spacing.md,
      marginBottom: spacing.sm,
    },
    optionActive: { borderColor: c.accent1, backgroundColor: c.accent1Soft },
    optionText: { flex: 1, fontSize: 15, color: c.text },
    rowBetween: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.md },
    muted: { flex: 1, fontSize: 14, color: c.textDim },
    value: { fontSize: 14, color: c.text },
    divider: { borderTopWidth: 1, borderTopColor: c.border, paddingTop: spacing.sm },
    totalLabel: { fontSize: 16, fontWeight: '600', color: c.text },
    total: { fontSize: 20, fontWeight: '800', color: c.accent1 },
  });
