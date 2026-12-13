import React from 'react';
import { FlatList, View } from 'react-native';
import { spacing } from '../theme';
import { useApp } from '../context/AppContext';
import { useSettings } from '../context/SettingsContext';
import { useResponsive } from '../hooks/useResponsive';
import ProductCard from '../components/ProductCard';
import { Button, EmptyState, Screen } from '../components/ui';

export default function FavoritesScreen({ navigation }) {
  const { products, favorites } = useApp();
  const { t } = useSettings();
  const { gridColumns, gutter, contentMaxWidth } = useResponsive();
  const list = products.filter((p) => favorites.includes(p.id));

  if (!list.length) {
    return (
      <Screen>
        <EmptyState
          icon="heart-outline"
          title={t('fav.empty.title')}
          subtitle={t('fav.empty.subtitle')}
          action={<Button title={t('common.explore')} onPress={() => navigation.navigate('Home')} />}
        />
      </Screen>
    );
  }

  return (
    <Screen>
    <FlatList
      key={`fav-${gridColumns}`}
      data={list}
      keyExtractor={(p) => p.id}
      numColumns={gridColumns}
      columnWrapperStyle={{ gap: spacing.md }}
      contentContainerStyle={{
        padding: gutter,
        gap: spacing.md,
        width: '100%',
        maxWidth: contentMaxWidth,
        alignSelf: 'center',
      }}
      renderItem={({ item }) => (
        <View style={{ flex: 1 / gridColumns }}>
          <ProductCard
            product={item}
            onPress={() => navigation.navigate('ProductDetail', { id: item.id })}
          />
        </View>
      )}
    />
    </Screen>
  );
}
