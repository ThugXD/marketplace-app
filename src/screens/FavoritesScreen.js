import React from 'react';
import { FlatList, View } from 'react-native';
import { colors, spacing } from '../theme';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import { Button, EmptyState } from '../components/ui';

export default function FavoritesScreen({ navigation }) {
  const { products, favorites } = useApp();
  const list = products.filter((p) => favorites.includes(p.id));

  if (!list.length) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <EmptyState
          icon="heart-outline"
          title="Sem favoritos"
          subtitle="Toque no coração de um anúncio para o guardar aqui."
          action={<Button title="Explorar" onPress={() => navigation.navigate('Home')} />}
        />
      </View>
    );
  }

  return (
    <FlatList
      style={{ backgroundColor: colors.background }}
      data={list}
      keyExtractor={(p) => p.id}
      numColumns={2}
      columnWrapperStyle={{ gap: spacing.md }}
      contentContainerStyle={{ padding: spacing.lg, gap: spacing.md }}
      renderItem={({ item }) => (
        <View style={{ flex: 1 / 2 }}>
          <ProductCard
            product={item}
            onPress={() => navigation.navigate('ProductDetail', { id: item.id })}
          />
        </View>
      )}
    />
  );
}
