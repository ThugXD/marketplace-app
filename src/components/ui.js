import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { radius, spacing } from '../theme';
import { useSettings, useThemedStyles } from '../context/SettingsContext';
import { useResponsive } from '../hooks/useResponsive';

// Fundo de ecrã (cor sólida)
export function Screen({ children, style }) {
  const { colors } = useSettings();
  return <View style={[{ flex: 1, backgroundColor: colors.background }, style]}>{children}</View>;
}

// Título de secção
export function SectionTitle({ children, size = 16, right, style }) {
  const styles = useThemedStyles(makeStyles);
  return (
    <View style={[styles.sectionTitleRow, style]}>
      <Text style={[styles.sectionTitle, { fontSize: size }]} numberOfLines={2}>
        {children}
      </Text>
      {right}
    </View>
  );
}

// Ícone dentro de um círculo de cor suave (estados vazios, modais, cabeçalhos)
export function IconCircle({ name, size = 28, color, box = 64, soft }) {
  const { colors } = useSettings();
  return (
    <View
      style={{
        width: box,
        height: box,
        borderRadius: box / 2,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: soft || colors.primarySoft,
      }}
    >
      <Ionicons name={name} size={size} color={color || colors.primary} />
    </View>
  );
}

export function Button({ title, onPress, variant = 'primary', icon, disabled, loading, style }) {
  const { colors } = useSettings();
  const styles = useThemedStyles(makeStyles);

  const bg = {
    primary: colors.primary,
    danger: colors.danger,
    outline: 'transparent',
    ghost: 'transparent',
  }[variant];
  const fg = {
    primary: colors.onPrimary,
    danger: '#FFFFFF',
    outline: colors.primary,
    ghost: colors.primary,
  }[variant];

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: bg },
        variant === 'outline' && { borderWidth: 1, borderColor: colors.primary },
        (disabled || loading) && { opacity: 0.5 },
        pressed && { opacity: 0.8 },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={fg} />
      ) : (
        <View style={styles.buttonInner}>
          {icon ? <Ionicons name={icon} size={18} color={fg} /> : null}
          <Text style={[styles.buttonText, { color: fg }]}>{title}</Text>
        </View>
      )}
    </Pressable>
  );
}

export function Input({ label, error, style, ...props }) {
  const { colors } = useSettings();
  const styles = useThemedStyles(makeStyles);
  return (
    <View style={[{ marginBottom: spacing.md }, style]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <TextInput
        placeholderTextColor={colors.textMuted}
        style={[
          styles.input,
          props.multiline && { height: 110, textAlignVertical: 'top' },
          error && { borderColor: colors.danger },
        ]}
        {...props}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

export function Chip({ label, icon, active, onPress }) {
  const { colors } = useSettings();
  const styles = useThemedStyles(makeStyles);
  return (
    <Pressable onPress={onPress} style={[styles.chip, active && styles.chipActive]}>
      {icon ? (
        <Ionicons name={icon} size={16} color={active ? colors.onPrimary : colors.text} />
      ) : null}
      <Text style={[styles.chipText, active && { color: colors.onPrimary }]}>{label}</Text>
    </Pressable>
  );
}

// Grupo de opções lado a lado (ex.: Claro | Escuro | Sistema)
export function Segmented({ options, value, onChange }) {
  const styles = useThemedStyles(makeStyles);
  return (
    <View style={styles.segmented}>
      {options.map((o) => {
        const active = o.value === value;
        return (
          <Pressable
            key={o.value}
            onPress={() => onChange(o.value)}
            style={[styles.segment, active && styles.segmentActive]}
          >
            <Text style={[styles.segmentText, active && styles.segmentTextActive]}>{o.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function EmptyState({ icon, title, subtitle, action }) {
  const styles = useThemedStyles(makeStyles);
  return (
    <View style={styles.empty}>
      <IconCircle name={icon} size={40} box={84} />
      <Text style={styles.emptyTitle}>{title}</Text>
      {subtitle ? <Text style={styles.emptySubtitle}>{subtitle}</Text> : null}
      {action ? <View style={styles.emptyAction}>{action}</View> : null}
    </View>
  );
}

export function QtyStepper({ value, onChange }) {
  const { colors } = useSettings();
  const styles = useThemedStyles(makeStyles);
  return (
    <View style={styles.stepper}>
      <Pressable onPress={() => onChange(value - 1)} style={styles.stepBtn} hitSlop={8}>
        <Ionicons name="remove" size={16} color={colors.text} />
      </Pressable>
      <Text style={styles.stepValue}>{value}</Text>
      <Pressable onPress={() => onChange(value + 1)} style={styles.stepBtn} hitSlop={8}>
        <Ionicons name="add" size={16} color={colors.text} />
      </Pressable>
    </View>
  );
}

// Centra o conteúdo e limita a largura em ecrãs grandes
export function Container({ children, maxWidth, style }) {
  const { contentMaxWidth } = useResponsive();
  return (
    <View
      style={[
        { width: '100%', maxWidth: maxWidth || contentMaxWidth, alignSelf: 'center' },
        style,
      ]}
    >
      {children}
    </View>
  );
}

export function Card({ children, style }) {
  const styles = useThemedStyles(makeStyles);
  return <View style={[styles.card, style]}>{children}</View>;
}

const makeStyles = (c) =>
  StyleSheet.create({
    sectionTitleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      marginBottom: spacing.md,
    },
    sectionTitle: { flex: 1, fontWeight: '700', color: c.text },
    button: {
      minHeight: 48,
      paddingHorizontal: spacing.lg,
      borderRadius: radius.md,
      alignItems: 'center',
      justifyContent: 'center',
    },
    buttonInner: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    buttonText: { fontSize: 16, fontWeight: '600' },
    label: { fontSize: 14, fontWeight: '500', color: c.text, marginBottom: 6 },
    input: {
      backgroundColor: c.surface,
      borderWidth: 1,
      borderColor: c.border,
      borderRadius: radius.md,
      paddingHorizontal: spacing.md,
      paddingVertical: 12,
      fontSize: 15,
      color: c.text,
    },
    error: { color: c.danger, fontSize: 13, marginTop: 4 },
    chip: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      paddingHorizontal: 14,
      paddingVertical: 8,
      borderRadius: 20,
      backgroundColor: c.chip,
    },
    chipActive: { backgroundColor: c.primary },
    chipText: { fontSize: 13, fontWeight: '500', color: c.text },
    segmented: {
      flexDirection: 'row',
      backgroundColor: c.chip,
      borderRadius: radius.md,
      padding: 3,
    },
    segment: {
      flex: 1,
      paddingVertical: 9,
      alignItems: 'center',
      borderRadius: radius.sm,
    },
    segmentActive: { backgroundColor: c.surface },
    segmentText: { fontSize: 14, fontWeight: '500', color: c.textMuted },
    segmentTextActive: { color: c.primary, fontWeight: '700' },
    empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl },
    emptyTitle: { fontSize: 18, fontWeight: '600', color: c.text, marginTop: spacing.lg },
    emptySubtitle: {
      fontSize: 14,
      color: c.textMuted,
      marginTop: spacing.xs,
      textAlign: 'center',
    },
    emptyAction: { marginTop: spacing.lg, alignSelf: 'center', width: '100%', maxWidth: 360 },
    stepper: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: c.border,
      borderRadius: radius.sm,
    },
    stepBtn: { paddingHorizontal: 10, paddingVertical: 6 },
    stepValue: { minWidth: 24, textAlign: 'center', fontWeight: '600', color: c.text },
    card: {
      backgroundColor: c.surface,
      borderRadius: radius.lg,
      borderWidth: 1,
      borderColor: c.border,
      padding: spacing.lg,
    },
  });
