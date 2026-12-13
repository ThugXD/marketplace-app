import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { radius, spacing } from '../theme';
import { formatPhone, localize } from '../data/mock';
import { useApp } from '../context/AppContext';
import { useSettings, useThemedStyles } from '../context/SettingsContext';
import { useResponsive } from '../hooks/useResponsive';
import { Card, Container, EmptyState, Screen } from '../components/ui';

export default function OrdersScreen() {
  const { orders } = useApp();
  const { t, language, formatPrice, formatDate } = useSettings();
  const { gutter, isWide } = useResponsive();
  const styles = useThemedStyles(makeStyles);

  if (!orders.length) {
    return (
      <Screen>
        <EmptyState
          icon="receipt-outline"
          title={t('orders.empty.title')}
          subtitle={t('orders.empty.subtitle')}
        />
      </Screen>
    );
  }

  return (
    <Screen>
    <ScrollView contentContainerStyle={{ padding: gutter }}>
      <Container maxWidth={900} style={isWide ? styles.grid : { gap: spacing.md }}>
        {orders.map((item) => (
          <Card key={item.id} style={isWide ? styles.cardWide : null}>
            <View style={styles.rowBetween}>
              <Text style={styles.id}>{item.id}</Text>
              <View style={styles.status}>
                <Text style={styles.statusText}>{t(`orders.status.${item.status}`)}</Text>
              </View>
            </View>
            <Text style={styles.muted}>
              {formatDate(item.date)} · {t(`pay.${item.shipping.payment}`)}
            </Text>
            <Text style={styles.muted}>
              {item.shipping.city} · {formatPhone(item.shipping.phone)}
            </Text>
            <View style={styles.items}>
              {item.items.map((i) => (
                <View key={i.productId} style={styles.rowBetween}>
                  <Text style={styles.itemText} numberOfLines={1}>
                    {i.qty} x {localize(i.product, language).title}
                  </Text>
                  <Text style={styles.itemText}>{formatPrice(i.price * i.qty)}</Text>
                </View>
              ))}
            </View>
            <View style={styles.rowBetween}>
              <Text style={styles.muted}>{t('orders.totalWithDelivery')}</Text>
              <Text style={styles.total}>{formatPrice(item.total)}</Text>
            </View>
          </Card>
        ))}
      </Container>
    </ScrollView>
    </Screen>
  );
}

const makeStyles = (c) =>
  StyleSheet.create({
    grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
    cardWide: { flexBasis: '48%', flexGrow: 1 },
    rowBetween: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: spacing.md,
    },
    id: { fontSize: 16, fontWeight: '700', color: c.text },
    status: {
      backgroundColor: c.warningSoft,
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: radius.sm,
    },
    statusText: { fontSize: 12, fontWeight: '600', color: c.warning },
    muted: { fontSize: 13, color: c.textDim, marginTop: 2 },
    items: {
      marginVertical: spacing.md,
      paddingVertical: spacing.sm,
      borderTopWidth: 1,
      borderBottomWidth: 1,
      borderColor: c.border,
      gap: 6,
    },
    itemText: { fontSize: 14, color: c.text, flexShrink: 1 },
    total: { fontSize: 17, fontWeight: '800', color: c.accent1 },
  });
