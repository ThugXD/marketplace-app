import React from 'react';
import { View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { SettingsProvider, useSettings } from './src/context/SettingsContext';
import { StatusProvider } from './src/context/StatusContext';
import { AppProvider } from './src/context/AppContext';
import AppNavigator from './src/navigation/AppNavigator';

function Root() {
  const { ready, isDark, colors } = useSettings();

  // Evita mostrar o tema errado antes de carregar as preferências guardadas
  if (!ready) return <View style={{ flex: 1, backgroundColor: colors.background }} />;

  return (
    <StatusProvider>
      <AppProvider>
        <AppNavigator />
        <StatusBar style={isDark ? 'light' : 'dark'} />
      </AppProvider>
    </StatusProvider>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <SettingsProvider>
        <Root />
      </SettingsProvider>
    </SafeAreaProvider>
  );
}
