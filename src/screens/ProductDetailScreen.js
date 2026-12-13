import React from 'react';
import { Image, Linking, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { radius, spacing } from '../theme';
import { CATEGORIES, formatPhone, localize } from '../data/mock';
import { useApp } from '../context/AppContext';
import { useSettings, useThemedStyles } from '../context/SettingsContext';
import { useStatus } from '../context/StatusContext';
import { useResponsive } from '../hooks/useResponsive';
import { Button, Card, Container, EmptyState, Screen, SectionTitle } from '../components/ui';

export default function ProductDetailScreen({ route, navigation }) {
  const { getProduct, addToCart, isFavorite, toggleFavorite, user } = useApp();
  const { colors, t, language, formatPrice, formatDate } = useSettings();
  const status = useStatus();
  const { isWide, gutter } = useResponsive();
  const styles = useThemedStyles(makeStyles);
  const product = getProduct(route.params?.id);

  if (!product) {
    return (
      <Screen>
        <EmptyState icon="alert-circle-outline" title={t('product.notFound')} />
      </Screen>
    );
  }

  const { title, description } = localize(product, language);
  const fav = isFavorite(product.id);
  const category = CATEGORIES.find((c) => c.id === product.category);
  const isOwner = !!user && product.ownerEmail === user.email;

  const handleAdd = () => {
    addToCart(product.id);
    status.success({
      title: t('product.added.title'),
      message: t('product.added.message', { title }),
      primary: {
        text: t('product.added.viewCart'),
        onPress: () => navigation.navigate('Tabs', { screen: 'Cart' }),
      },
      secondary: { text: t('product.added.continue') },
    });
  };

  const handleContact = () => {
    const phone = product.seller.phone;
    if (!phone) return;
    const showInfo = () =>
      status.info({
        title: t('product.contact.title'),
        message: t('product.contact.message', { phone: formatPhone(phone) }),
      });
    if (Platform.OS === 'web') return showInfo();
    Linking.openURL(`tel:+258${phone}`).catch(showInfo);
  };

  const info = (
    <View style={{ gap: spacing.md }}>
      <Card>
        <View style={styles.rowBetween}>
          <Text style={styles.price}>{formatPrice(product.price)}</Text>
          <Pressable onPress={() => toggleFavorite(product.id)} hitSlop={8} style={styles.iconBtn}>
            <Ionicons
              name={fav ? 'heart' : 'heart-outline'}
              size={22}
              color={fav ? colors.danger : colors.text}
            />
          </Pressable>
        </View>
        <Text style={styles.title}>{title}</Text>

        <View style={styles.tags}>
          <View style={styles.tag}>
            <Text style={styles.tagText}>{t(`cond.${product.condition}`)}</Text>
          </View>
          {category ? (
            <View style={styles.tag}>
              <Ionicons name={category.icon} size={12} color={colors.textDim} />
              <Text style={styles.tagText}>{t(`cat.${category.id}`)}</Text>
            </View>
          ) : null}
        </View>

        <View style={[styles.row, { marginTop: spacing.md }]}>
          <Ionicons name="location-outline" size={16} color={colors.textMuted} />
          <Text style={styles.muted}>{product.location}</Text>
        </View>
        <View style={[styles.row, { marginTop: 6 }]}>
          <Ionicons name="calendar-outline" size={16} color={colors.textMuted} />
          <Text style={styles.muted}>
            {t('product.publishedOn', { date: formatDate(product.createdAt) })}
          </Text>
        </View>
      </Card>

      <Card>
        <SectionTitle>{t('product.description')}</SectionTitle>
        <Text style={styles.description}>{description}</Text>
      </Card>

      <Card>
        <SectionTitle>{t('product.seller')}</SectionTitle>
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
          {!isOwner && product.seller.phone ? (
            <Pressable onPress={handleContact} style={styles.callBtn}>
              <Ionicons name="call-outline" size={18} color={colors.primary} />
            </Pressable>
          ) : null}
        </View>
      </Card>

      {isWide ? (
        isOwner ? (
          <Text style={[styles.muted, { textAlign: 'center' }]}>{t('product.ownListing')}</Text>
        ) : (
          <Button icon="cart-outline" title={t('product.addToCart')} onPress={handleAdd} />
        )
      ) : null}
    </View>
  );

  // Tablet / computador: imagem à esquerda, informação à direita
  if (isWide) {
    return (
      <Screen>
        <ScrollView contentContainerStyle={{ padding: gutter }}>
          <Container style={styles.wideRow}>
            <View style={styles.wideImageCol}>
              <View style={styles.imageFrame}>
                <Image source={{ uri: product.image }} style={styles.wideImage} />
              </View>
            </View>
            <View style={styles.wideInfoCol}>{info}</View>
          </Container>
        </ScrollView>
      </Screen>
    );
  }

  // Telemóvel
  return (
    <Screen>
      <ScrollView contentContainerStyle={{ paddingBottom: isOwner ? spacing.xl : 110 }}>
        <Image source={{ uri: product.image }} style={styles.image} />
        <View style={{ marginTop: spacing.md, paddingHorizontal: spacing.md }}>{info}</View>
        {isOwner ? (
          <Text style={[styles.muted, { textAlign: 'center', marginTop: spacing.lg }]}>
            {t('product.ownListing')}
          </Text>
        ) : null}
      </ScrollView>

      {!isOwner ? (
        <SafeAreaView edges={['bottom']} style={styles.footer}>
          <Button
            icon="cart-outline"
            title={t('product.addToCart')}
            onPress={handleAdd}
            style={{ flex: 1 }}
          />
        </SafeAreaView>
      ) : null}
    </Screen>
  );
}

const makeStyles = (c) =>
  StyleSheet.create({
    image: { width: '100%', aspectRatio: 1, backgroundColor: c.chip },
    wideRow: { flexDirection: 'row', gap: spacing.xl, alignItems: 'flex-start' },
    wideImageCol: { flex: 1.1 },
    wideInfoCol: { flex: 1 },
    imageFrame: {
      borderRadius: radius.lg,
      borderWidth: 1,
      borderColor: c.border,
      overflow: 'hidden',
    },
    wideImage: { width: '100%', aspectRatio: 1, backgroundColor: c.chip },
    rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    price: { fontSize: 24, fontWeight: '700', color: c.primary },
    title: { fontSize: 18, fontWeight: '600', color: c.text, marginTop: 4 },
    iconBtn: {
      width: 40,
      height: 40,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: c.border,
      backgroundColor: c.chip,
      alignItems: 'center',
      justifyContent: 'center',
    },
    tags: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md },
    tag: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      backgroundColor: c.chip,
      borderWidth: 1,
      borderColor: c.border,
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: radius.sm,
    },
    tagText: { fontSize: 12, fontWeight: '500', color: c.textDim },
    muted: { fontSize: 13, color: c.textDim },
    description: { fontSize: 15, lineHeight: 23, color: c.text, opacity: 0.9 },
    seller: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    avatar: {
      width: 46,
      height: 46,
      borderRadius: 23,
      backgroundColor: c.primary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    avatarText: { color: c.onPrimary, fontWeight: '700', fontSize: 18 },
    sellerName: { fontSize: 15, fontWeight: '600', color: c.text },
    callBtn: {
      width: 42,
      height: 42,
      borderRadius: 21,
      borderWidth: 1,
      borderColor: c.primary,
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
      backgroundColor: c.surface,
      borderTopWidth: 1,
      borderTopColor: c.border,
    },
  });
