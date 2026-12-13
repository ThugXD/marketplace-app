import React, { useMemo } from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { useSettings } from '../context/SettingsContext';
import { useResponsive } from '../hooks/useResponsive';

import HomeScreen from '../screens/HomeScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import SellScreen from '../screens/SellScreen';
import CartScreen from '../screens/CartScreen';
import ProfileScreen from '../screens/ProfileScreen';
import ProductDetailScreen from '../screens/ProductDetailScreen';
import CheckoutScreen from '../screens/CheckoutScreen';
import MyListingsScreen from '../screens/MyListingsScreen';
import OrdersScreen from '../screens/OrdersScreen';
import { LoginScreen, RegisterScreen } from '../screens/AuthScreens';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const TAB_ICONS = {
  Home: 'home',
  Favorites: 'heart',
  Sell: 'add-circle',
  Cart: 'cart',
  Profile: 'person',
};

function Tabs() {
  const { cartCount } = useApp();
  const { colors, t } = useSettings();
  const { isWide, isDesktop } = useResponsive();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        // Telemóvel: barra em baixo. Tablet/computador: barra lateral.
        tabBarPosition: isWide ? 'left' : 'bottom',
        // Na barra lateral as etiquetas têm de ficar ao lado do ícone
        tabBarLabelPosition: isWide ? 'beside-icon' : 'below-icon',
        tabBarActiveTintColor: colors.accent1,
        tabBarInactiveTintColor: colors.textDim,
        tabBarActiveBackgroundColor: isWide ? colors.accent1Soft : undefined,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          ...(isWide ? { paddingTop: 16, minWidth: isDesktop ? 200 : 170 } : {}),
        },
        tabBarItemStyle: isWide ? { borderRadius: 12, marginHorizontal: 8, marginVertical: 2 } : undefined,
        tabBarLabelStyle: { fontSize: isWide ? 14 : 11, fontWeight: '600' },
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.text,
        headerTitleStyle: { fontWeight: '700' },
        headerShadowVisible: false,
        tabBarIcon: ({ focused, color, size }) => (
          <Ionicons
            name={focused ? TAB_ICONS[route.name] : `${TAB_ICONS[route.name]}-outline`}
            size={size}
            color={color}
          />
        ),
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: t('tab.home'), headerShown: false }}
      />
      <Tab.Screen name="Favorites" component={FavoritesScreen} options={{ title: t('tab.favorites') }} />
      <Tab.Screen
        name="Sell"
        component={SellScreen}
        options={{ title: t('tab.sell'), headerTitle: t('screen.newListing') }}
      />
      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{
          title: t('tab.cart'),
          tabBarBadge: cartCount > 0 ? cartCount : undefined,
          tabBarBadgeStyle: { backgroundColor: colors.accent2, color: '#FFFFFF' },
        }}
      />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: t('tab.profile') }} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const { colors, isDark, t } = useSettings();

  const navTheme = useMemo(() => {
    const base = isDark ? DarkTheme : DefaultTheme;
    return {
      ...base,
      dark: isDark,
      colors: {
        ...base.colors,
        primary: colors.primary,
        background: colors.bg0,
        card: colors.surface,
        text: colors.text,
        border: colors.border,
        notification: colors.accent2,
      },
    };
  }, [colors, isDark]);

  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: colors.surface },
          headerTintColor: colors.text,
          headerTitleStyle: { fontWeight: '700' },
          headerBackTitle: t('common.back'),
          headerShadowVisible: false,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="Tabs" component={Tabs} options={{ headerShown: false }} />
        <Stack.Screen
          name="ProductDetail"
          component={ProductDetailScreen}
          options={{ title: t('screen.details') }}
        />
        <Stack.Screen
          name="Checkout"
          component={CheckoutScreen}
          options={{ title: t('screen.checkout') }}
        />
        <Stack.Screen
          name="MyListings"
          component={MyListingsScreen}
          options={{ title: t('screen.myListings') }}
        />
        <Stack.Screen name="Orders" component={OrdersScreen} options={{ title: t('screen.orders') }} />
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ title: '', presentation: 'modal' }}
        />
        <Stack.Screen
          name="Register"
          component={RegisterScreen}
          options={{ title: '', presentation: 'modal' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
