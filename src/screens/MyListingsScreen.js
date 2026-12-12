import React from 'react';
import { Alert, FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, formatPrice, radius, spacing } from '../theme';
import { useApp } from '../context/AppContext';
import { Button, EmptyState } from '../components/ui';

export default function MyListingsScreen({ navigation }) {
  const { myProducts, removeProduct } = useApp();

  if (!myProducts.length) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <EmptyState
          icon="pricetags-outline"
          title="Ainda sem anúncios"
          subtitle="Publique o seu primeiro produto."
          action={<Button title="Publicar anúncio" onPress={() => navigation.navigate('Tabs', { screen: 'Sell' })} />}
        />
      </View>
    );
  }

  const confirmRemove = (p) =>
    Alert.alert('Remover anúncio', `Remover "${p.title}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Remover', style: 'destructive', onPress: () => removeProduct(p.id) },
    ]);

  return (
    <FlatList
      style={{ backgroundColor: colors.background }}
      data={myProducts}
      keyExtractor={(p) => p.id}
      contentContainerStyle={{ padding: spacing.lg, gap: spacing.md }}
      renderItem={({ item }) => (
        <Pressable
          style={styles.item}
          onPress={() => navigation.navigate('ProductDetail', { id: item.id })}
        >
          <Image source={{ uri: item.image }} style={styles.image} />
          <View style={{ flex: 1 }}>
            <Text style={styles.title} numberOfLines={2}>
              {item.title}
            </Text>
            <Text style={styles.price}>{formatPrice(item.price)}</Text>
            <Text style={styles.muted}>{item.createdAt}</Text>
          </View>
          <Pressable onPress={() => confirmRemove(item)} hitSlop={8}>
            <Ionicons name="trash-outline" size={20} color={colors.danger} />
          </Pressable>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  image: { width: 64, height: 64, borderRadius: radius.md, backgroundColor: colors.chip },
  title: { fontSize: 15, fontWeight: '500', color: colors.text },
  price: { fontSize: 14, fontWeight: '700', color: colors.primary, marginTop: 2 },
  muted: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
});
