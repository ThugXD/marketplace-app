import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { radius, spacing } from '../theme';
import { CATEGORIES, localize } from '../data/mock';
import { useApp } from '../context/AppContext';
import { useSettings, useThemedStyles } from '../context/SettingsContext';
import { useResponsive } from '../hooks/useResponsive';
import ProductCard from '../components/ProductCard';
import { Chip, EmptyState, Screen } from '../components/ui';
import { QuickToggles } from '../components/Preferences';

const SORTS = ['recent', 'priceAsc', 'priceDesc'];

export default function HomeScreen({ navigation }) {
  const { products, user } = useApp();
  const { colors, t, language } = useSettings();
  const { gridColumns, gutter, contentMaxWidth, isMobile } = useResponsive();
  const styles = useThemedStyles(makeStyles);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('recent');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (!q) return true;
      const { title } = localize(p, language);
      return (
        title.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q)
      );
    });
    if (sort === 'priceAsc') list = [...list].sort((a, b) => a.price - b.price);
    else if (sort === 'priceDesc') list = [...list].sort((a, b) => b.price - a.price);
    else list = [...list].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
    return list;
  }, [products, query, category, sort, language]);

  const header = (
    <View style={{ paddingHorizontal: gutter }}>
      <View style={styles.top}>
        <View style={{ flex: 1 }}>
          {/* <Text style={styles.hello}>
            {t('home.hello')}
            {user ? `, ${user.name}` : ''}
          </Text> */}
          <Text style={[styles.headline, !isMobile && { fontSize: 28 }]}>{t('home.headline')}</Text>
        </View>
        <QuickToggles />
      </View>

      <View style={styles.search}>
        <Ionicons name="search" size={18} color={colors.textDim} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder={t('home.search')}
          placeholderTextColor={colors.textDim}
          style={styles.searchInput}
          returnKeyType="search"
        />
        {query ? (
          <Pressable onPress={() => setQuery('')} hitSlop={8}>
            <Ionicons name="close-circle" size={18} color={colors.textDim} />
          </Pressable>
        ) : null}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: spacing.sm }}
      >
        {CATEGORIES.map((c) => (
          <Chip
            key={c.id}
            icon={c.icon}
            label={t(`cat.${c.id}`)}
            active={c.id === category}
            onPress={() => setCategory(c.id)}
          />
        ))}
      </ScrollView>

      <View style={styles.sortRow}>
        <Text style={styles.count}>{t('home.count', { n: filtered.length })}</Text>
        <View style={styles.sorts}>
          {SORTS.map((s) => (
            <Pressable key={s} onPress={() => setSort(s)} hitSlop={6}>
              <Text style={[styles.sortText, sort === s && styles.sortActive]}>
                {t(`home.sort.${s}`)}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>
    </View>
  );

  return (
    <Screen>
    <SafeAreaView style={styles.container} edges={['top']}>
      <FlatList
        key={`grid-${gridColumns}`}
        data={filtered}
        keyExtractor={(p) => p.id}
        numColumns={gridColumns}
        ListHeaderComponent={header}
        columnWrapperStyle={{ gap: spacing.md, paddingHorizontal: gutter }}
        contentContainerStyle={{
          gap: spacing.md,
          paddingBottom: spacing.xl,
          width: '100%',
          maxWidth: contentMaxWidth,
          alignSelf: 'center',
        }}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <View style={{ flex: 1 / gridColumns }}>
            <ProductCard
              product={item}
              onPress={() => navigation.navigate('ProductDetail', { id: item.id })}
            />
          </View>
        )}
        ListEmptyComponent={
          <EmptyState
            icon="search-outline"
            title={t('home.empty.title')}
            subtitle={t('home.empty.subtitle')}
          />
        }
      />
    </SafeAreaView>
    </Screen>
  );
}

const makeStyles = (c) =>
  StyleSheet.create({
    container: { flex: 1 },
    top: {
      paddingTop: spacing.lg,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
    },
    hello: { fontSize: 14, color: c.textDim },
    headline: { fontSize: 22, fontWeight: '700', color: c.text, marginTop: 2 },
    search: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      backgroundColor: c.surface,
      borderWidth: 1,
      borderColor: c.border,
      borderRadius: radius.md,
      paddingHorizontal: spacing.md,
      marginVertical: spacing.lg,
      height: 48,
    },
    searchInput: { flex: 1, fontSize: 15, color: c.text, height: '100%' },
    sortRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: spacing.sm,
      paddingTop: spacing.lg,
      paddingBottom: spacing.xs,
    },
    sorts: { flexDirection: 'row', gap: spacing.md },
    count: { fontSize: 13, color: c.textDim },
    sortText: { fontSize: 13, color: c.textDim },
    sortActive: { color: c.accent1, fontWeight: '700' },
  });
