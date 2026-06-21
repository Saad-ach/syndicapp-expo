import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { CompositeNavigationProp } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RootStackParamList, TabParamList } from '../../navigation/AppNavigator';
import { useAuthStore } from '../../store/authStore';

type ProfileNavigationProp = CompositeNavigationProp<
  BottomTabNavigationProp<TabParamList, 'Profile'>,
  NativeStackNavigationProp<RootStackParamList>
>;

type Props = { navigation: ProfileNavigationProp };

export default function ProfileScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { user, logout } = useAuthStore();
  const isAdmin = user?.role === 'ADMIN_SYNDIC';

  const menuItems = [
    { icon: '✏️', label: 'Modifier mon profil' },
    { icon: '🔔', label: 'Préférences notifications' },
    { icon: '🔒', label: 'Sécurité & mot de passe' },
    { icon: '🏠', label: "Détails de l'appartement" },
    { icon: '📄', label: 'Mes documents' },
  ];

  return (
    <View style={s.container}>
      <View style={[s.header, { paddingTop: insets.top + 16 }]}><Text style={s.title}>Mon profil</Text></View>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        <View style={s.profileCard}>
          <View style={s.avatar}><Text style={s.avatarText}>{user?.nom?.substring(0,2).toUpperCase() || 'U'}</Text></View>
          <View>
            <Text style={s.profileName}>{user?.nom}</Text>
            <Text style={s.profileRole}>{isAdmin ? '🛡️ Admin Syndic' : '👤 Résident'}</Text>
            <Text style={s.profileApt}>{user?.appartement}</Text>
          </View>
        </View>

        <Text style={s.sectionTitle}>MON COMPTE</Text>
        <View style={s.menuSection}>
          {menuItems.map((item, i) => (
            <TouchableOpacity key={i} style={[s.menuItem, i === menuItems.length-1 && !isAdmin && { borderBottomWidth: 0 }]}>
              <Text style={{ fontSize: 20 }}>{item.icon}</Text>
              <Text style={s.menuLabel}>{item.label}</Text>
              <Text style={{ color: '#9AAFCA', fontSize: 18 }}>›</Text>
            </TouchableOpacity>
          ))}
          {isAdmin && (
            <TouchableOpacity style={[s.menuItem, { borderBottomWidth: 0 }]} onPress={() => navigation.navigate('Admin')}>
              <Text style={{ fontSize: 20 }}>📊</Text>
              <Text style={[s.menuLabel, { flex: 1 }]}>Tableau de bord Admin</Text>
              <View style={s.adminBadge}><Text style={s.adminBadgeText}>Admin</Text></View>
            </TouchableOpacity>
          )}
        </View>

        <TouchableOpacity style={s.logoutBtn} onPress={logout}>
          <Text style={s.logoutText}>🚪 Se déconnecter</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0D1B2A' },
  header: { padding: 20, paddingTop: 16 },
  title: { fontSize: 24, fontWeight: '700', color: '#E8F0FB' },
  profileCard: { flexDirection: 'row', alignItems: 'center', gap: 16, margin: 20, backgroundColor: '#1A2B3C', borderRadius: 20, padding: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.07)' },
  avatar: { width: 64, height: 64, borderRadius: 32, backgroundColor: '#00C9A7', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#0D1B2A', fontWeight: '700', fontSize: 22 },
  profileName: { fontSize: 18, fontWeight: '700', color: '#E8F0FB' },
  profileRole: { fontSize: 12, color: '#00C9A7', marginTop: 3 },
  profileApt: { fontSize: 12, color: '#9AAFCA', marginTop: 2 },
  sectionTitle: { fontSize: 11, fontWeight: '700', color: '#9AAFCA', letterSpacing: 0.8, paddingHorizontal: 20, marginBottom: 8 },
  menuSection: { marginHorizontal: 20, backgroundColor: '#1A2B3C', borderRadius: 16, borderWidth: 1, borderColor: 'rgba(255,255,255,0.07)' },
  menuItem: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)' },
  menuLabel: { flex: 1, fontSize: 14, fontWeight: '500', color: '#E8F0FB' },
  adminBadge: { backgroundColor: 'rgba(245,166,35,0.15)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  adminBadgeText: { fontSize: 11, color: '#F5A623', fontWeight: '700' },
  logoutBtn: { margin: 20, backgroundColor: '#1A2B3C', borderWidth: 1, borderColor: 'rgba(255,107,138,0.3)', borderRadius: 14, padding: 16, alignItems: 'center' },
  logoutText: { color: '#FF6B8A', fontSize: 15, fontWeight: '600' },
});
