import React from 'react';
import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, formatPrice, radius, spacing } from '../theme';
import { useApp } from '../context/AppContext';
import { Button, EmptyState, QtyStepper } from '../components/ui';

export default function CartScreen({ navigation }) {
  const { cartItems, cartTotal, updateQty, removeFromCart, user } = useApp();

  if (cartItems.length === 0) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <EmptyState
          icon="cart-outline"
          title="O carrinho está vazio"
          subtitle="Explore os anúncios e adicione produtos."
          action={<Button title="Explorar" onPress={() => navigation.navigate('Home')} />}
        />
      </View>
    );
  }

  const goCheckout = () => {
    if (!user) return navigation.navigate('Login', { redirect: 'Checkout' });
    navigation.navigate('Checkout');
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={cartItems}
        keyExtractor={(i) => i.productId}
        contentContainerStyle={{ padding: spacing.lg, gap: spacing.md }}
        renderItem={({ item }) => (
          <Pressable
            style={styles.item}
            onPress={() => navigation.navigate('ProductDetail', { id: item.productId })}
          >
            <Image source={{ uri: item.product.image }} style={styles.image} />
            <View style={{ flex: 1, justifyContent: 'space-between' }}>
              <View style={styles.rowBetween}>
                <Text style={styles.title} numberOfLines={2}>
                  {item.product.title}
                </Text>
                <Pressable onPress={() => removeFromCart(item.productId)} hitSlop={8}>
                  <Ionicons name="trash-outline" size={18} color={colors.danger} />
                </Pressable>
              </View>
              <View style={styles.rowBetween}>
                <Text style={styles.price}>{formatPrice(item.product.price * item.qty)}</Text>
                <QtyStepper value={item.qty} onChange={(q) => updateQty(item.productId, q)} />
              </View>
            </View>
          </Pressable>
        )}
      />

      <View style={styles.footer}>
        <View style={styles.rowBetween}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.total}>{formatPrice(cartTotal)}</Text>
        </View>
        <Button title="Finalizar compra" onPress={goCheckout} style={{ marginTop: spacing.md }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  item: {
    flexDirection: 'row',
    gap: spacing.md,
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  image: { width: 80, height: 80, borderRadius: radius.md, backgroundColor: colors.chip },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.sm,
  },
  title: { flex: 1, fontSize: 15, fontWeight: '500', color: colors.text },
  price: { fontSize: 15, fontWeight: '700', color: colors.primary },
  footer: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  totalLabel: { fontSize: 16, color: colors.textMuted },
  total: { fontSize: 20, fontWeight: '700', color: colors.text },
});
