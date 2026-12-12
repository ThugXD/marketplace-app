import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '../theme';
import { useApp } from '../context/AppContext';
import { Button, EmptyState } from '../components/ui';

function MenuItem({ icon, label, value, onPress }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.item, pressed && { opacity: 0.7 }]}>
      <Ionicons name={icon} size={20} color={colors.text} />
      <Text style={styles.itemLabel}>{label}</Text>
      {value !== undefined ? <Text style={styles.itemValue}>{value}</Text> : null}
      <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
    </Pressable>
  );
}

export default function ProfileScreen({ navigation }) {
  const { user, logout, myProducts, orders, favorites } = useApp();

  if (!user) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <EmptyState
          icon="person-circle-outline"
          title="Bem-vindo"
          subtitle="Inicie sessão para gerir anúncios e encomendas."
          action={
            <View style={{ gap: spacing.md }}>
              <Button title="Iniciar sessão" onPress={() => navigation.navigate('Login')} />
              <Button
                title="Criar conta"
                variant="outline"
                onPress={() => navigation.navigate('Register')}
              />
            </View>
          }
        />
      </View>
    );
  }

  return (
    <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={{ padding: spacing.lg }}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{user.name.charAt(0).toUpperCase()}</Text>
        </View>
        <View>
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.email}>{user.email}</Text>
        </View>
      </View>

      <View style={styles.stats}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{myProducts.length}</Text>
          <Text style={styles.statLabel}>Anúncios</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.stat}>
          <Text style={styles.statValue}>{orders.length}</Text>
          <Text style={styles.statLabel}>Encomendas</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.stat}>
          <Text style={styles.statValue}>{favorites.length}</Text>
          <Text style={styles.statLabel}>Favoritos</Text>
        </View>
      </View>

      <View style={styles.menu}>
        <MenuItem
          icon="pricetags-outline"
          label="Os meus anúncios"
          onPress={() => navigation.navigate('MyListings')}
        />
        <MenuItem
          icon="receipt-outline"
          label="As minhas encomendas"
          onPress={() => navigation.navigate('Orders')}
        />
        <MenuItem
          icon="add-circle-outline"
          label="Publicar anúncio"
          onPress={() => navigation.navigate('Sell')}
        />
      </View>

      <Button title="Terminar sessão" variant="outline" onPress={logout} style={{ marginTop: spacing.xl }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#fff', fontSize: 26, fontWeight: '700' },
  name: { fontSize: 20, fontWeight: '700', color: colors.text },
  email: { fontSize: 14, color: colors.textMuted },
  stats: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: spacing.lg,
    marginTop: spacing.xl,
  },
  stat: { flex: 1, alignItems: 'center' },
  statValue: { fontSize: 20, fontWeight: '700', color: colors.text },
  statLabel: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  divider: { width: 1, backgroundColor: colors.border },
  menu: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    marginTop: spacing.lg,
    overflow: 'hidden',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  itemLabel: { flex: 1, fontSize: 15, color: colors.text },
  itemValue: { fontSize: 14, color: colors.textMuted },
});
