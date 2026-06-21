import React, { useEffect } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuthStore } from '../store/authStore';

import LoginScreen from '../screens/auth/LoginScreen';
import DashboardScreen from '../screens/dashboard/DashboardScreen';
import FinancesScreen from '../screens/finances/FinancesScreen';
import ReclamationsScreen from '../screens/reclamations/ReclamationsScreen';
import ResidenceScreen from '../screens/residence/ResidenceScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import SondagesScreen from '../screens/sondages/SondagesScreen';
import AdminScreen from '../screens/admin/AdminScreen';

export type RootStackParamList = {
  Login: undefined;
  Main: undefined;
  Sondages: undefined;
  Admin: undefined;
};

export type TabParamList = {
  Dashboard: undefined;
  Finances: undefined;
  Reclamations: undefined;
  Residence: undefined;
  Profile: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

const ICONS: Record<keyof TabParamList, string> = {
  Dashboard: '🏠',
  Finances: '💰',
  Reclamations: '📋',
  Residence: '🏢',
  Profile: '👤',
};

function MainTabs() {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#1A2B3C',
          borderTopColor: 'rgba(255,255,255,0.07)',
          height: 60 + insets.bottom,
          paddingBottom: Math.max(insets.bottom, 8),
        },
        tabBarActiveTintColor: '#00C9A7',
        tabBarInactiveTintColor: '#8A9BB0',
        tabBarIcon: ({ focused }) => (
          <Text style={{ fontSize: 20, opacity: focused ? 1 : 0.6 }}>{ICONS[route.name]}</Text>
        ),
      })}>
      <Tab.Screen name="Dashboard" component={DashboardScreen} options={{ title: 'Accueil' }} />
      <Tab.Screen name="Finances" component={FinancesScreen} options={{ title: 'Finances' }} />
      <Tab.Screen name="Reclamations" component={ReclamationsScreen} options={{ title: 'Réclamations' }} />
      <Tab.Screen name="Residence" component={ResidenceScreen} options={{ title: 'Résidence' }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Profil' }} />
    </Tab.Navigator>
  );
}

function LoadingScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: '#0D1B2A', alignItems: 'center', justifyContent: 'center' }}>
      <ActivityIndicator size="large" color="#00C9A7" />
      <Text style={{ color: '#9AAFCA', marginTop: 16, fontSize: 14 }}>Chargement...</Text>
    </View>
  );
}

export default function AppNavigator() {
  const { user, loadUser, isInitializing } = useAuthStore();

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  if (isInitializing) {
    return <LoadingScreen />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!user ? (
          <Stack.Screen name="Login" component={LoginScreen} />
        ) : (
          <>
            <Stack.Screen name="Main" component={MainTabs} />
            <Stack.Screen name="Sondages" component={SondagesScreen} />
            <Stack.Screen name="Admin" component={AdminScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
