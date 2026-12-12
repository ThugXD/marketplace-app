import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, formatPrice, radius, spacing } from '../theme';
import { useApp } from '../context/AppContext';

export default function ProductCard({ product, onPress }) {
  const { isFavorite, toggleFavorite } = useApp();
  const fav = isFavorite(product.id);

  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && { opacity: 0.9 }]}>
      <View>
        <Image source={{ uri: product.image }} style={styles.image} />
        <Pressable
          onPress={() => toggleFavorite(product.id)}
          style={styles.favBtn}
          hitSlop={8}
        >
          <Ionicons
            name={fav ? 'heart' : 'heart-outline'}
            size={18}
            color={fav ? colors.danger : colors.text}
          />
        </Pressable>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{product.condition}</Text>
        </View>
      </View>
      <View style={styles.body}>
        <Text style={styles.price}>{formatPrice(product.price)}</Text>
        <Text style={styles.title} numberOfLines={2}>
          {product.title}
        </Text>
        <View style={styles.row}>
          <Ionicons name="location-outline" size={12} color={colors.textMuted} />
          <Text style={styles.location} numberOfLines={1}>
            {product.location}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  image: { width: '100%', aspectRatio: 1, backgroundColor: colors.chip },
  favBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: colors.surface,
    borderRadius: 16,
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    left: 8,
    top: 8,
    backgroundColor: colors.surface,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radius.sm,
  },
  badgeText: { fontSize: 11, fontWeight: '600', color: colors.text },
  body: { padding: spacing.sm + 2 },
  price: { fontSize: 16, fontWeight: '700', color: colors.primary },
  title: { fontSize: 14, color: colors.text, marginTop: 2, minHeight: 36 },
  row: { flexDirection: 'row', alignItems: 'center', marginTop: 4, gap: 3 },
  location: { fontSize: 12, color: colors.textMuted, flex: 1 },
});
