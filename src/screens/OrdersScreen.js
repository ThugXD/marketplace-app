import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { colors, formatPrice, radius, spacing } from '../theme';
import { useApp } from '../context/AppContext';
import { EmptyState } from '../components/ui';

export default function OrdersScreen() {
  const { orders } = useApp();

  if (!orders.length) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <EmptyState
          icon="receipt-outline"
          title="Sem encomendas"
          subtitle="As suas compras aparecerão aqui."
        />
      </View>
    );
  }

  return (
    <FlatList
      style={{ backgroundColor: colors.background }}
      data={orders}
      keyExtractor={(o) => o.id}
      contentContainerStyle={{ padding: spacing.lg, gap: spacing.md }}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <Text style={styles.id}>{item.id}</Text>
            <View style={styles.status}>
              <Text style={styles.statusText}>{item.status}</Text>
            </View>
          </View>
          <Text style={styles.muted}>{item.date}</Text>
          <View style={styles.items}>
            {item.items.map((i, idx) => (
              <Text key={idx} style={styles.itemText} numberOfLines={1}>
                {i.qty} x {i.title}
              </Text>
            ))}
          </View>
          <View style={styles.rowBetween}>
            <Text style={styles.muted}>Total (com entrega)</Text>
            <Text style={styles.total}>
              {formatPrice(item.total + (item.shipping?.delivery || 0))}
            </Text>
          </View>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  id: { fontSize: 16, fontWeight: '700', color: colors.text },
  status: {
    backgroundColor: colors.chip,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.sm,
  },
  statusText: { fontSize: 12, fontWeight: '600', color: colors.warning },
  muted: { fontSize: 13, color: colors.textMuted },
  items: {
    marginVertical: spacing.md,
    paddingVertical: spacing.sm,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.border,
    gap: 4,
  },
  itemText: { fontSize: 14, color: colors.text },
  total: { fontSize: 16, fontWeight: '700', color: colors.primary },
});
