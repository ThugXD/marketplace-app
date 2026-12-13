import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { radius, spacing } from '../theme';
import { useApp } from '../context/AppContext';
import { useSettings, useThemedStyles } from '../context/SettingsContext';
import { localize } from '../data/mock';

export default function ProductCard({ product, onPress }) {
  const { isFavorite, toggleFavorite } = useApp();
  const { colors, t, language, formatPrice } = useSettings();
  const styles = useThemedStyles(makeStyles);
  const fav = isFavorite(product.id);
  const { title } = localize(product, language);

  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && { opacity: 0.9 }]}>
      <View>
        <Image source={{ uri: product.image }} style={styles.image} />
        <Pressable onPress={() => toggleFavorite(product.id)} style={styles.favBtn} hitSlop={8}>
          <Ionicons
            name={fav ? 'heart' : 'heart-outline'}
            size={18}
            color={fav ? colors.danger : colors.text}
          />
        </Pressable>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{t(`cond.${product.condition}`)}</Text>
        </View>
      </View>
      <View style={styles.body}>
        <Text style={styles.price} numberOfLines={1}>
          {formatPrice(product.price)}
        </Text>
        <Text style={styles.title} numberOfLines={2}>
          {title}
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

const makeStyles = (c) =>
  StyleSheet.create({
    card: {
      flex: 1,
      backgroundColor: c.surface,
      borderRadius: radius.lg,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: c.border,
    },
    image: { width: '100%', aspectRatio: 1, backgroundColor: c.chip },
    favBtn: {
      position: 'absolute',
      top: 8,
      right: 8,
      backgroundColor: c.surface,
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
      backgroundColor: c.surface,
      paddingHorizontal: 8,
      paddingVertical: 3,
      borderRadius: radius.sm,
    },
    badgeText: { fontSize: 11, fontWeight: '600', color: c.text },
    body: { padding: spacing.sm + 2 },
    price: { fontSize: 15, fontWeight: '700', color: c.primary },
    title: { fontSize: 14, color: c.text, marginTop: 2, minHeight: 36 },
    row: { flexDirection: 'row', alignItems: 'center', marginTop: 4, gap: 3 },
    location: { fontSize: 12, color: c.textMuted, flex: 1 },
  });
