import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import StatusModal from '../components/StatusModal';
import { useSettings } from './SettingsContext';

const StatusContext = createContext(null);

/*
  Uso:
    const status = useStatus();
    status.success({ title, message, primary: { text, onPress }, secondary: { text, onPress } });
    status.error({ title, message });
    status.confirm({ title, message, confirmText, destructive: true, onConfirm });
*/
export function StatusProvider({ children }) {
  const { t } = useSettings();
  const [current, setCurrent] = useState(null);

  const hide = useCallback(() => setCurrent(null), []);

  const show = useCallback(
    (options) => setCurrent({ type: 'info', ...options, key: Date.now() }),
    []
  );

  const api = useMemo(
    () => ({
      show,
      hide,
      success: (o) => show({ ...o, type: 'success' }),
      error: (o) => show({ ...o, type: 'error' }),
      warning: (o) => show({ ...o, type: 'warning' }),
      info: (o) => show({ ...o, type: 'info' }),
      confirm: ({ title, message, confirmText, cancelText, destructive, onConfirm }) =>
        show({
          type: destructive ? 'danger' : 'confirm',
          title,
          message,
          primary: {
            text: confirmText || t('common.ok'),
            variant: destructive ? 'danger' : 'primary',
            onPress: onConfirm,
          },
          secondary: { text: cancelText || t('common.cancel') },
        }),
    }),
    [show, hide, t]
  );

  const press = (action) => {
    hide();
    // Executa depois de fechar, para que a acção possa abrir outro modal
    if (action?.onPress) setTimeout(action.onPress, 0);
  };

  return (
    <StatusContext.Provider value={api}>
      {children}
      <StatusModal
        visible={!!current}
        type={current?.type}
        title={current?.title}
        message={current?.message}
        primary={current?.primary || { text: t('common.ok') }}
        secondary={current?.secondary}
        onPrimary={() => press(current?.primary)}
        onSecondary={() => press(current?.secondary)}
        onDismiss={hide}
      />
    </StatusContext.Provider>
  );
}

export function useStatus() {
  const ctx = useContext(StatusContext);
  if (!ctx) throw new Error('useStatus deve ser usado dentro de StatusProvider');
  return ctx;
}
