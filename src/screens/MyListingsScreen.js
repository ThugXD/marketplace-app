import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { radius, spacing } from '../theme';
import { useApp } from '../context/AppContext';
import { useSettings, useThemedStyles } from '../context/SettingsContext';
import { useStatus } from '../context/StatusContext';
import { useResponsive } from '../hooks/useResponsive';
import { Button, Container, EmptyState, Screen } from '../components/ui';

export default function MyListingsScreen({ navigation }) {
  const { myProducts, removeProduct } = useApp();
  const { colors, t, formatPrice, formatDate } = useSettings();
  const status = useStatus();
  const { gutter, isWide } = useResponsive();
  const styles = useThemedStyles(makeStyles);

  if (!myProducts.length) {
    return (
      <Screen>
        <EmptyState
          icon="pricetags-outline"
          title={t('listings.empty.title')}
          subtitle={t('listings.empty.subtitle')}
          action={
            <Button
              title={t('profile.publish')}
              onPress={() => navigation.navigate('Tabs', { screen: 'Sell' })}
            />
          }
        />
      </Screen>
    );
  }

  const confirmRemove = (p) =>
    status.confirm({
      title: t('listings.remove.title'),
      message: t('listings.remove.message', { title: p.title }),
      confirmText: t('listings.remove.confirm'),
      destructive: true,
      onConfirm: () => {
        removeProduct(p.id);
        status.success({
          title: t('listings.removed.title'),
          message: t('listings.removed.message'),
        });
      },
    });

  return (
    <Screen>
    <ScrollView contentContainerStyle={{ padding: gutter }}>
      <Container maxWidth={900} style={isWide ? styles.grid : { gap: spacing.md }}>
        {myProducts.map((item) => (
          <Pressable
            key={item.id}
            style={[styles.item, isWide && styles.itemWide]}
            onPress={() => navigation.navigate('ProductDetail', { id: item.id })}
          >
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={{ flex: 1 }}>
              <Text style={styles.title} numberOfLines={2}>
                {item.title}
              </Text>
              <Text style={styles.price}>{formatPrice(item.price)}</Text>
              <Text style={styles.muted}>{formatDate(item.createdAt)}</Text>
            </View>
            <Pressable onPress={() => confirmRemove(item)} hitSlop={8} style={styles.removeBtn}>
              <Ionicons name="trash-outline" size={20} color={colors.accent2} />
            </Pressable>
          </Pressable>
        ))}
      </Container>
    </ScrollView>
    </Screen>
  );
}

const makeStyles = (c) =>
  StyleSheet.create({
    grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
    item: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      backgroundColor: c.cardBg,
      padding: spacing.md,
      borderRadius: radius.lg,
      borderWidth: 1,
      borderColor: c.border,
    },
    itemWide: { flexBasis: '48%', flexGrow: 1 },
    image: { width: 68, height: 68, borderRadius: radius.md, backgroundColor: c.chip },
    title: { fontSize: 15, fontWeight: '500', color: c.text },
    price: { fontSize: 14, fontWeight: '700', color: c.accent1, marginTop: 2 },
    muted: { fontSize: 12, color: c.textDim, marginTop: 2 },
    removeBtn: {
      width: 38,
      height: 38,
      borderRadius: 19,
      borderWidth: 1,
      borderColor: c.border,
      backgroundColor: c.chip,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
