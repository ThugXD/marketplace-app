import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing } from '../theme';
import { Button } from '../components/ui';

export default function OrderSuccessScreen({ route, navigation }) {
  const { orderId } = route.params || {};
  return (
    <View style={styles.container}>
      <View style={styles.circle}>
        <Ionicons name="checkmark" size={48} color="#fff" />
      </View>
      <Text style={styles.title}>Encomenda confirmada</Text>
      <Text style={styles.subtitle}>
        A sua encomenda {orderId} foi registada. O vendedor entrará em contacto em breve.
      </Text>
      <View style={{ alignSelf: 'stretch', gap: spacing.md, marginTop: spacing.xl }}>
        <Button title="Ver encomendas" onPress={() => navigation.replace('Orders')} />
        <Button
          title="Voltar ao início"
          variant="outline"
          onPress={() => navigation.navigate('Tabs', { screen: 'Home' })}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  circle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: colors.success,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontSize: 22, fontWeight: '700', color: colors.text, marginTop: spacing.lg },
  subtitle: {
    fontSize: 15,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.sm,
    lineHeight: 22,
  },
});
