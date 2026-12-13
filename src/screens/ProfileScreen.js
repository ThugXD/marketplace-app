import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { radius, spacing } from '../theme';
import { useApp } from '../context/AppContext';
import { useSettings, useThemedStyles } from '../context/SettingsContext';
import { useStatus } from '../context/StatusContext';
import { useResponsive } from '../hooks/useResponsive';
import { Button, Card, Container, IconCircle, Screen } from '../components/ui';
import { PreferencesPanel } from '../components/Preferences';

function MenuItem({ icon, label, onPress, last }) {
  const { colors } = useSettings();
  const styles = useThemedStyles(makeStyles);
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.item, last && { borderBottomWidth: 0 }, pressed && { opacity: 0.7 }]}
    >
      <Ionicons name={icon} size={20} color={colors.primary} />
      <Text style={styles.itemLabel}>{label}</Text>
      <Ionicons name="chevron-forward" size={18} color={colors.textDim} />
    </Pressable>
  );
}

export default function ProfileScreen({ navigation }) {
  const { user, logout, myProducts, orders, favorites } = useApp();
  const { t } = useSettings();
  const status = useStatus();
  const { gutter, isWide } = useResponsive();
  const styles = useThemedStyles(makeStyles);

  const confirmLogout = () =>
    status.confirm({
      title: t('profile.logout.title'),
      message: t('profile.logout.message'),
      confirmText: t('profile.logout.confirm'),
      destructive: true,
      onConfirm: () => {
        logout();
        status.success({
          title: t('profile.logout.done'),
          message: t('profile.logout.doneMessage'),
        });
      },
    });

  const account = user ? (
    <View style={{ gap: spacing.lg }}>
      <Card style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{user.name.charAt(0).toUpperCase()}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.email}>{user.email}</Text>
        </View>
      </Card>

      <Card style={styles.stats}>
        {[
          [myProducts.length, t('profile.listings')],
          [orders.length, t('profile.orders')],
          [favorites.length, t('profile.favorites')],
        ].map(([value, label], idx) => (
          <React.Fragment key={label}>
            {idx > 0 ? <View style={styles.divider} /> : null}
            <View style={styles.stat}>
              <Text style={styles.statValue}>{value}</Text>
              <Text style={styles.statLabel}>{label}</Text>
            </View>
          </React.Fragment>
        ))}
      </Card>

      <Card style={{ padding: 0, overflow: 'hidden' }}>
        <MenuItem
          icon="pricetags-outline"
          label={t('profile.myListings')}
          onPress={() => navigation.navigate('MyListings')}
        />
        <MenuItem
          icon="receipt-outline"
          label={t('profile.myOrders')}
          onPress={() => navigation.navigate('Orders')}
        />
        <MenuItem
          icon="add-circle-outline"
          label={t('profile.publish')}
          onPress={() => navigation.navigate('Sell')}
          last
        />
      </Card>

      <Button title={t('profile.logout')} variant="outline" icon="log-out-outline" onPress={confirmLogout} />
    </View>
  ) : (
    <Card style={{ alignItems: 'center', paddingVertical: spacing.xxl }}>
      <IconCircle name="person-outline" size={36} box={76} />
      <Text style={[styles.name, { marginTop: spacing.lg }]}>{t('profile.welcome')}</Text>
      <Text style={[styles.email, { textAlign: 'center', marginTop: 4 }]}>
        {t('profile.guestSubtitle')}
      </Text>
      <View style={{ alignSelf: 'stretch', gap: spacing.md, marginTop: spacing.xl }}>
        <Button title={t('auth.login.title')} onPress={() => navigation.navigate('Login')} />
        <Button
          title={t('auth.register.title')}
          variant="outline"
          onPress={() => navigation.navigate('Register')}
        />
      </View>
    </Card>
  );

  return (
    <Screen>
    <ScrollView contentContainerStyle={{ padding: gutter }}>
      <Container maxWidth={isWide ? 1000 : 640}>
        {isWide ? (
          <View style={{ flexDirection: 'row', gap: spacing.xl, alignItems: 'flex-start' }}>
            <View style={{ flex: 1.3 }}>{account}</View>
            <View style={{ flex: 1 }}>
              <PreferencesPanel />
            </View>
          </View>
        ) : (
          <View style={{ gap: spacing.lg }}>
            {account}
            <PreferencesPanel />
          </View>
        )}
      </Container>
    </ScrollView>
    </Screen>
  );
}

const makeStyles = (c) =>
  StyleSheet.create({
    header: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    avatar: {
      width: 60,
      height: 60,
      borderRadius: 30,
      backgroundColor: c.primary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    avatarText: { color: c.onPrimary, fontSize: 24, fontWeight: '700' },
    name: { fontSize: 20, fontWeight: '700', color: c.text },
    email: { fontSize: 14, color: c.textDim },
    stats: { flexDirection: 'row', paddingVertical: spacing.lg, paddingHorizontal: 0 },
    stat: { flex: 1, alignItems: 'center' },
    statValue: { fontSize: 20, fontWeight: '700', color: c.text },
    statLabel: { fontSize: 12, color: c.textDim, marginTop: 2 },
    divider: { width: 1, backgroundColor: c.border },
    item: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      padding: spacing.lg,
      borderBottomWidth: 1,
      borderBottomColor: c.border,
    },
    itemLabel: { flex: 1, fontSize: 15, color: c.text },
  });
