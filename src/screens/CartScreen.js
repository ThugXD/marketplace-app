import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { radius, spacing } from '../theme';
import { localize } from '../data/mock';
import { useApp } from '../context/AppContext';
import { useSettings, useThemedStyles } from '../context/SettingsContext';
import { useStatus } from '../context/StatusContext';
import { useResponsive } from '../hooks/useResponsive';
import { Button, Card, Container, EmptyState, QtyStepper, Screen, SectionTitle } from '../components/ui';

export default function CartScreen({ navigation }) {
  const { cartItems, cartTotal, cartCount, updateQty, removeFromCart, user } = useApp();
  const { colors, t, language, formatPrice } = useSettings();
  const status = useStatus();
  const { isDesktop, gutter } = useResponsive();
  const styles = useThemedStyles(makeStyles);

  if (cartItems.length === 0) {
    return (
      <Screen>
        <EmptyState
          icon="cart-outline"
          title={t('cart.empty.title')}
          subtitle={t('cart.empty.subtitle')}
          action={<Button title={t('common.explore')} onPress={() => navigation.navigate('Home')} />}
        />
      </Screen>
    );
  }

  const confirmRemove = (item) => {
    const { title } = localize(item.product, language);
    status.confirm({
      title: t('cart.remove.title'),
      message: t('cart.remove.message', { title }),
      confirmText: t('cart.remove.confirm'),
      destructive: true,
      onConfirm: () => {
        removeFromCart(item.productId);
        status.success({
          title: t('cart.removed.title'),
          message: t('cart.removed.message', { title }),
        });
      },
    });
  };

  const goCheckout = () => {
    if (!user) return navigation.navigate('Login', { redirect: 'Checkout' });
    navigation.navigate('Checkout');
  };

  const list = (
    <View style={{ gap: spacing.md, flex: isDesktop ? 1.6 : undefined }}>
      {cartItems.map((item) => (
        <Pressable
          key={item.productId}
          style={styles.item}
          onPress={() => navigation.navigate('ProductDetail', { id: item.productId })}
        >
          <Image source={{ uri: item.product.image }} style={styles.image} />
          <View style={{ flex: 1, justifyContent: 'space-between', gap: spacing.sm }}>
            <View style={styles.rowBetween}>
              <Text style={styles.title} numberOfLines={2}>
                {localize(item.product, language).title}
              </Text>
              <Pressable onPress={() => confirmRemove(item)} hitSlop={8}>
                <Ionicons name="trash-outline" size={18} color={colors.accent2} />
              </Pressable>
            </View>
            <View style={styles.rowBetween}>
              <Text style={styles.price}>{formatPrice(item.product.price * item.qty)}</Text>
              <QtyStepper
                value={item.qty}
                onChange={(q) => (q <= 0 ? confirmRemove(item) : updateQty(item.productId, q))}
              />
            </View>
          </View>
        </Pressable>
      ))}
    </View>
  );

  const summary = (
    <Card style={isDesktop ? { flex: 1 } : null}>
      <SectionTitle>{t('cart.summary')}</SectionTitle>
      <View style={styles.rowBetween}>
        <Text style={styles.muted}>{t('cart.items', { n: cartCount })}</Text>
        <Text style={styles.muted}>{formatPrice(cartTotal)}</Text>
      </View>
      <View style={[styles.rowBetween, styles.totalRow]}>
        <Text style={styles.totalLabel}>{t('common.total')}</Text>
        <Text style={styles.total}>{formatPrice(cartTotal)}</Text>
      </View>
      <Button title={t('cart.checkout')} onPress={goCheckout} style={{ marginTop: spacing.lg }} />
    </Card>
  );

  return (
    <Screen>
    <ScrollView contentContainerStyle={{ padding: gutter }}>
      <Container maxWidth={isDesktop ? 1100 : 720}>
        {isDesktop ? (
          <View style={{ flexDirection: 'row', gap: spacing.xl, alignItems: 'flex-start' }}>
            {list}
            {summary}
          </View>
        ) : (
          <View style={{ gap: spacing.lg }}>
            {list}
            {summary}
          </View>
        )}
      </Container>
    </ScrollView>
    </Screen>
  );
}

const makeStyles = (c) =>
  StyleSheet.create({
    item: {
      flexDirection: 'row',
      gap: spacing.md,
      backgroundColor: c.cardBg,
      padding: spacing.md,
      borderRadius: radius.lg,
      borderWidth: 1,
      borderColor: c.border,
    },
    image: { width: 84, height: 84, borderRadius: radius.md, backgroundColor: c.chip },
    rowBetween: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: spacing.sm,
    },
    title: { flex: 1, fontSize: 15, fontWeight: '500', color: c.text },
    price: { fontSize: 15, fontWeight: '700', color: c.accent1 },
    muted: { fontSize: 14, color: c.textDim },
    totalRow: {
      borderTopWidth: 1,
      borderTopColor: c.border,
      paddingTop: spacing.md,
      marginTop: spacing.md,
    },
    totalLabel: { fontSize: 16, fontWeight: '600', color: c.text },
    total: { fontSize: 22, fontWeight: '800', color: c.accent1 },
  });
