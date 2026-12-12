import React from 'react';
import { Alert, Image, Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, formatPrice, radius, spacing } from '../theme';
import { CATEGORIES } from '../data/mock';
import { useApp } from '../context/AppContext';
import { Button, EmptyState } from '../components/ui';

export default function ProductDetailScreen({ route, navigation }) {
  const { getProduct, addToCart, isFavorite, toggleFavorite, user } = useApp();
  const product = getProduct(route.params?.id);

  if (!product) {
    return <EmptyState icon="alert-circle-outline" title="Produto não encontrado" />;
  }

  const fav = isFavorite(product.id);
  const category = CATEGORIES.find((c) => c.id === product.category);
  const isOwner = user && product.ownerEmail === user.email;

  const handleAdd = () => {
    addToCart(product.id);
    Alert.alert('Adicionado', 'Produto adicionado ao carrinho.', [
      { text: 'Continuar', style: 'cancel' },
      { text: 'Ver carrinho', onPress: () => navigation.navigate('Tabs', { screen: 'Cart' }) },
    ]);
  };

  const handleContact = () => {
    if (!product.seller.phone) return;
    Linking.openURL(`tel:${product.seller.phone}`).catch(() =>
      Alert.alert('Contacto', `Telefone: ${product.seller.phone}`)
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        <Image source={{ uri: product.image }} style={styles.image} />

        <View style={styles.section}>
          <View style={styles.rowBetween}>
            <Text style={styles.price}>{formatPrice(product.price)}</Text>
            <Pressable onPress={() => toggleFavorite(product.id)} hitSlop={8}>
              <Ionicons
                name={fav ? 'heart' : 'heart-outline'}
                size={26}
                color={fav ? colors.danger : colors.text}
              />
            </Pressable>
          </View>
          <Text style={styles.title}>{product.title}</Text>

          <View style={styles.tags}>
            <View style={styles.tag}>
              <Text style={styles.tagText}>{product.condition}</Text>
            </View>
            {category ? (
              <View style={styles.tag}>
                <Text style={styles.tagText}>{category.name}</Text>
              </View>
            ) : null}
          </View>

          <View style={[styles.row, { marginTop: spacing.sm }]}>
            <Ionicons name="location-outline" size={16} color={colors.textMuted} />
            <Text style={styles.muted}>{product.location}</Text>
          </View>
          <View style={[styles.row, { marginTop: 4 }]}>
            <Ionicons name="calendar-outline" size={16} color={colors.textMuted} />
            <Text style={styles.muted}>Publicado em {product.createdAt}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Descrição</Text>
          <Text style={styles.description}>{product.description}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Vendedor</Text>
          <View style={styles.seller}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{product.seller.name.charAt(0)}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.sellerName}>{product.seller.name}</Text>
              <View style={styles.row}>
                <Ionicons name="star" size={14} color={colors.warning} />
                <Text style={styles.muted}>{product.seller.rating.toFixed(1)}</Text>
              </View>
            </View>
            {!isOwner ? (
              <Pressable onPress={handleContact} style={styles.callBtn}>
                <Ionicons name="call-outline" size={18} color={colors.primary} />
              </Pressable>
            ) : null}
          </View>
        </View>
      </ScrollView>

      {!isOwner ? (
        <SafeAreaView edges={['bottom']} style={styles.footer}>
          <Button title="Adicionar ao carrinho" onPress={handleAdd} style={{ flex: 1 }} />
        </SafeAreaView>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  image: { width: '100%', aspectRatio: 1, backgroundColor: colors.chip },
  section: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    marginTop: spacing.sm,
  },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  price: { fontSize: 24, fontWeight: '700', color: colors.primary },
  title: { fontSize: 18, fontWeight: '600', color: colors.text, marginTop: 4 },
  tags: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md },
  tag: {
    backgroundColor: colors.chip,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.sm,
  },
  tagText: { fontSize: 12, fontWeight: '500', color: colors.text },
  muted: { fontSize: 13, color: colors.textMuted },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: spacing.sm },
  description: { fontSize: 15, lineHeight: 22, color: colors.text },
  seller: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#fff', fontWeight: '700', fontSize: 18 },
  sellerName: { fontSize: 15, fontWeight: '600', color: colors.text },
  callBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    padding: spacing.lg,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
});
