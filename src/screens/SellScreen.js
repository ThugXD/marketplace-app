import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { spacing } from '../theme';
import { CATEGORIES, CONDITIONS, MZ_PHONE_REGEX } from '../data/mock';
import { useApp } from '../context/AppContext';
import { useSettings, useThemedStyles } from '../context/SettingsContext';
import { useStatus } from '../context/StatusContext';
import { useResponsive } from '../hooks/useResponsive';
import { Button, Card, Chip, Container, EmptyState, Input, Screen } from '../components/ui';

const EMPTY = {
  title: '',
  price: '',
  category: '',
  condition: 'used',
  location: '',
  phone: '',
  description: '',
};

export default function SellScreen({ navigation }) {
  const { user, addProduct } = useApp();
  const { t } = useSettings();
  const status = useStatus();
  const { gutter, formMaxWidth, isWide } = useResponsive();
  const styles = useThemedStyles(makeStyles);
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  if (!user) {
    return (
      <Screen>
        <EmptyState
          icon="pricetag-outline"
          title={t('sell.guest.title')}
          subtitle={t('sell.guest.subtitle')}
          action={
            <Button title={t('auth.login.title')} onPress={() => navigation.navigate('Login')} />
          }
        />
      </Screen>
    );
  }

  const set = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));

  const submit = () => {
    const e = {};
    const phone = form.phone.replace(/\s/g, '');
    if (form.title.trim().length < 3) e.title = t('sell.err.title');
    if (!form.price || isNaN(Number(form.price)) || Number(form.price) <= 0)
      e.price = t('sell.err.price');
    if (!form.category) e.category = t('sell.err.category');
    if (!form.location.trim()) e.location = t('sell.err.location');
    if (phone && !MZ_PHONE_REGEX.test(phone)) e.phone = t('sell.err.phone');
    if (form.description.trim().length < 10) e.description = t('sell.err.description');
    setErrors(e);

    if (Object.keys(e).length) {
      status.error({ title: t('sell.invalid.title'), message: t('sell.invalid.message') });
      return;
    }

    const product = addProduct({
      ...form,
      phone,
      title: form.title.trim(),
      description: form.description.trim(),
    });
    setForm(EMPTY);
    status.success({
      title: t('sell.success.title'),
      message: t('sell.success.message'),
      primary: {
        text: t('sell.success.view'),
        onPress: () => navigation.navigate('ProductDetail', { id: product.id }),
      },
      secondary: { text: t('sell.success.new') },
    });
  };

  return (
    <Screen>
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={{ padding: gutter }} keyboardShouldPersistTaps="handled">
        <Container maxWidth={formMaxWidth}>
          <Card>
            <Input
              label={t('sell.title')}
              value={form.title}
              onChangeText={set('title')}
              placeholder={t('sell.titlePh')}
              error={errors.title}
            />

            <View style={isWide ? styles.twoCols : null}>
              <Input
                label={t('sell.price')}
                value={form.price}
                onChangeText={(v) => set('price')(v.replace(/[^0-9.]/g, ''))}
                keyboardType="numeric"
                placeholder="0"
                error={errors.price}
                style={isWide ? { flex: 1 } : null}
              />
              <Input
                label={t('sell.phone')}
                value={form.phone}
                onChangeText={(v) => set('phone')(v.replace(/[^0-9\s]/g, ''))}
                keyboardType="phone-pad"
                placeholder="84 123 4567"
                maxLength={11}
                error={errors.phone}
                style={isWide ? { flex: 1 } : null}
              />
            </View>

            <Text style={styles.label}>{t('sell.category')}</Text>
            <View style={styles.wrap}>
              {CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                <Chip
                  key={c.id}
                  icon={c.icon}
                  label={t(`cat.${c.id}`)}
                  active={form.category === c.id}
                  onPress={() => set('category')(c.id)}
                />
              ))}
            </View>
            {errors.category ? <Text style={styles.error}>{errors.category}</Text> : null}

            <Text style={[styles.label, { marginTop: spacing.md }]}>{t('sell.condition')}</Text>
            <View style={styles.wrap}>
              {CONDITIONS.map((c) => (
                <Chip
                  key={c}
                  label={t(`cond.${c}`)}
                  active={form.condition === c}
                  onPress={() => set('condition')(c)}
                />
              ))}
            </View>

            <Input
              label={t('sell.location')}
              value={form.location}
              onChangeText={set('location')}
              placeholder={t('sell.locationPh')}
              error={errors.location}
              style={{ marginTop: spacing.md }}
            />
            <Input
              label={t('sell.description')}
              value={form.description}
              onChangeText={set('description')}
              placeholder={t('sell.descriptionPh')}
              multiline
              error={errors.description}
            />

            <Text style={styles.hint}>{t('sell.hint')}</Text>

            <Button
              icon="checkmark"
              title={t('sell.publish')}
              onPress={submit}
              style={{ marginTop: spacing.lg }}
            />
          </Card>
        </Container>
      </ScrollView>
    </KeyboardAvoidingView>
    </Screen>
  );
}

const makeStyles = (c) =>
  StyleSheet.create({
    twoCols: { flexDirection: 'row', gap: spacing.md },
    label: { fontSize: 13, fontWeight: '500', color: c.textDim, marginBottom: 6 },
    wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
    error: { color: c.accent2, fontSize: 13, marginTop: 4 },
    hint: { fontSize: 12, color: c.textDim },
  });
