import React from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSettings, useThemedStyles } from '../context/SettingsContext';
import { radius, spacing } from '../theme';
import { Button, IconCircle } from './ui';

const ICONS = {
  success: 'checkmark-circle',
  error: 'close-circle',
  warning: 'alert-circle',
  info: 'information-circle',
  confirm: 'help-circle',
  danger: 'trash',
};

export default function StatusModal({
  visible,
  type = 'info',
  title,
  message,
  primary,
  secondary,
  onPrimary,
  onSecondary,
  onDismiss,
}) {
  const { colors } = useSettings();
  const styles = useThemedStyles(makeStyles);

  const tone = {
    success: [colors.success, colors.successSoft],
    error: [colors.danger, colors.dangerSoft],
    danger: [colors.danger, colors.dangerSoft],
    warning: [colors.warning, colors.warningSoft],
    info: [colors.info, colors.infoSoft],
    confirm: [colors.primary, colors.primarySoft],
  }[type] || [colors.info, colors.infoSoft];

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onDismiss}>
      <Pressable style={styles.backdrop} onPress={secondary ? onDismiss : undefined}>
        <Pressable style={styles.card} onPress={() => {}}>
          <IconCircle
            name={ICONS[type] || ICONS.info}
            size={36}
            box={68}
            color={tone[0]}
            soft={tone[1]}
          />
          {title ? <Text style={styles.title}>{title}</Text> : null}
          {message ? <Text style={styles.message}>{message}</Text> : null}
          <View style={styles.actions}>
            <Button
              title={primary?.text}
              variant={primary?.variant || 'primary'}
              onPress={onPrimary}
            />
            {secondary ? (
              <Button title={secondary.text} variant="outline" onPress={onSecondary} />
            ) : null}
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const makeStyles = (c) =>
  StyleSheet.create({
    backdrop: {
      flex: 1,
      backgroundColor: c.overlay,
      alignItems: 'center',
      justifyContent: 'center',
      padding: spacing.xl,
    },
    card: {
      width: '100%',
      maxWidth: 400,
      backgroundColor: c.surface,
      borderRadius: radius.xl,
      padding: spacing.xl,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: c.border,
    },
    title: {
      fontSize: 19,
      fontWeight: '700',
      color: c.text,
      textAlign: 'center',
      marginTop: spacing.lg,
    },
    message: {
      fontSize: 15,
      lineHeight: 22,
      color: c.textMuted,
      textAlign: 'center',
      marginTop: spacing.sm,
    },
    actions: { alignSelf: 'stretch', gap: spacing.sm, marginTop: spacing.xl },
  });
