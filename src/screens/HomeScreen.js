import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '../theme';
import { CATEGORIES } from '../data/mock';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import { EmptyState } from '../components/ui';

const SORTS = [
  { id: 'recent', label: 'Recentes' },
  { id: 'price_asc', label: 'Menor preço' },
  { id: 'price_desc', label: 'Maior preço' },
];

export default function HomeScreen({ navigation }) {
  const { products, user } = useApp();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('recent');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products.filter(
      (p) =>
        (category === 'all' || p.category === category) &&
        (!q || p.title.toLowerCase().includes(q) || p.location.toLowerCase().includes(q))
    );
    if (sort === 'price_asc') list = [...list].sort((a, b) => a.price - b.price);
    else if (sort === 'price_desc') list = [...list].sort((a, b) => b.price - a.price);
    else list = [...list].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
    return list;
  }, [products, query, category, sort]);

  const header = (
    <View>
      <View style={styles.top}>
        <View>
          <Text style={styles.hello}>Olá{user ? `, ${user.name}` : ''}</Text>
          <Text style={styles.headline}>O que procura hoje?</Text>
        </View>
      </View>

      <View style={styles.search}>
        <Ionicons name="search" size={18} color={colors.textMuted} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Pesquisar produtos ou local"
          placeholderTextColor={colors.textMuted}
          style={styles.searchInput}
          returnKeyType="search"
        />
        {query ? (
          <Pressable onPress={() => setQuery('')} hitSlop={8}>
            <Ionicons name="close-circle" size={18} color={colors.textMuted} />
          </Pressable>
        ) : null}
      </View>

      <FlatList
        data={CATEGORIES}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(c) => c.id}
        contentContainerStyle={{ paddingHorizontal: spacing.lg, gap: spacing.sm }}
        renderItem={({ item }) => {
          const active = item.id === category;
          return (
            <Pressable
              onPress={() => setCategory(item.id)}
              style={[styles.chip, active && styles.chipActive]}
            >
              <Ionicons name={item.icon} size={16} color={active ? '#fff' : colors.text} />
              <Text style={[styles.chipText, active && { color: '#fff' }]}>{item.name}</Text>
            </Pressable>
          );
        }}
      />

      <View style={styles.sortRow}>
        <Text style={styles.count}>{filtered.length} anúncios</Text>
        <View style={{ flexDirection: 'row', gap: spacing.sm }}>
          {SORTS.map((s) => (
            <Pressable key={s.id} onPress={() => setSort(s.id)}>
              <Text style={[styles.sortText, sort === s.id && styles.sortActive]}>{s.label}</Text>
            </Pressable>
          ))}
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <FlatList
        data={filtered}
        keyExtractor={(p) => p.id}
        numColumns={2}
        ListHeaderComponent={header}
        columnWrapperStyle={{ gap: spacing.md, paddingHorizontal: spacing.lg }}
        contentContainerStyle={{ gap: spacing.md, paddingBottom: spacing.xl }}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <View style={{ flex: 1 / 2 }}>
            <ProductCard
              product={item}
              onPress={() => navigation.navigate('ProductDetail', { id: item.id })}
            />
          </View>
        )}
        ListEmptyComponent={
          <EmptyState
            icon="search-outline"
            title="Nenhum resultado"
            subtitle="Tente outra pesquisa ou categoria."
          />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  top: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  hello: { fontSize: 14, color: colors.textMuted },
  headline: { fontSize: 22, fontWeight: '700', color: colors.text, marginTop: 2 },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    margin: spacing.lg,
    height: 46,
  },
  searchInput: { flex: 1, fontSize: 15, color: colors.text },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.chip,
  },
  chipActive: { backgroundColor: colors.primary },
  chipText: { fontSize: 13, fontWeight: '500', color: colors.text },
  sortRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xs,
  },
  count: { fontSize: 13, color: colors.textMuted },
  sortText: { fontSize: 13, color: colors.textMuted },
  sortActive: { color: colors.primary, fontWeight: '600' },
});
