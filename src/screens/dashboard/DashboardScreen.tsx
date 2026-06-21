import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { CompositeNavigationProp } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RootStackParamList, TabParamList } from '../../navigation/AppNavigator';
import { useAuthStore } from '../../store/authStore';

type DashboardNavigationProp = CompositeNavigationProp<
  BottomTabNavigationProp<TabParamList, 'Dashboard'>,
  NativeStackNavigationProp<RootStackParamList>
>;

type Props = { navigation: DashboardNavigationProp };

export default function DashboardScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { user } = useAuthStore();

  const quickActions: { icon: string; label: string; screen: keyof TabParamList | 'Sondages'; color: string }[] = [
    { icon: '💰', label: 'Mes charges', screen: 'Finances', color: 'rgba(0,201,167,0.1)' },
    { icon: '📋', label: 'Réclamation', screen: 'Reclamations', color: 'rgba(255,107,138,0.1)' },
    { icon: '📅', label: 'Réserver', screen: 'Residence', color: 'rgba(245,166,35,0.1)' },
    { icon: '📊', label: 'Sondages', screen: 'Sondages', color: 'rgba(99,155,255,0.1)' },
  ];

  const activities = [
    { icon: '💳', title: 'Charge de maintenance', sub: 'Échéance 15 juin 2025', badge: '450 DH', color: '#F5A623' },
    { icon: '🔧', title: 'Ascenseur en panne', sub: 'Réclamation #RC-0042', badge: 'En cours', color: '#639BFF' },
    { icon: '🔔', title: 'Assemblée générale', sub: '20 juin à 18h', badge: 'Nouveau', color: '#F5A623' },
    { icon: '✅', title: 'Paiement confirmé', sub: 'Charge mai 2025', badge: 'Payé', color: '#00C9A7' },
  ];

  return (
    <View style={s.container}>
      <View style={[s.topBar, { paddingTop: insets.top + 16 }]}>
        <Text style={s.logo}>SyndicApp 🏢</Text>
        <View style={s.avatar}><Text style={s.avatarText}>{user?.nom?.substring(0,2).toUpperCase() || 'U'}</Text></View>
      </View>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
        <View style={s.heroCard}>
          <Text style={s.greeting}>Bonjour 👋</Text>
          <Text style={s.greetingName}>{user?.nom}</Text>
          <Text style={s.aptText}>{user?.appartement}</Text>
          <View style={s.statsRow}>
            <View style={s.statBox}><Text style={s.statLabel}>Charges dues</Text><Text style={[s.statVal,{color:'#FF6B8A'}]}>1 450 DH</Text></View>
            <View style={s.statBox}><Text style={s.statLabel}>Payé ce mois</Text><Text style={[s.statVal,{color:'#00C9A7'}]}>2 800 DH</Text></View>
            <View style={s.statBox}><Text style={s.statLabel}>Réclamations</Text><Text style={[s.statVal,{color:'#639BFF'}]}>3</Text></View>
          </View>
        </View>

        <Text style={s.sectionTitle}>ACTIONS RAPIDES</Text>
        <View style={s.quickGrid}>
          {quickActions.map((a) => (
            <TouchableOpacity key={a.screen} style={s.quickBtn} onPress={() => navigation.navigate(a.screen)}>
              <View style={[s.quickIcon, { backgroundColor: a.color }]}><Text style={{ fontSize: 24 }}>{a.icon}</Text></View>
              <Text style={s.quickLabel}>{a.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={s.sectionTitle}>ACTIVITÉ RÉCENTE</Text>
        {activities.map((item, i) => (
          <View key={i} style={s.actItem}>
            <Text style={{ fontSize: 26 }}>{item.icon}</Text>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={s.actTitle}>{item.title}</Text>
              <Text style={s.actSub}>{item.sub}</Text>
            </View>
            <View style={[s.badge, { backgroundColor: `${item.color}22` }]}>
              <Text style={[s.badgeText, { color: item.color }]}>{item.badge}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0D1B2A' },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, paddingTop: 16 },
  logo: { fontSize: 18, fontWeight: '700', color: '#E8F0FB' },
  avatar: { width: 38, height: 38, borderRadius: 19, backgroundColor: '#00C9A7', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#0D1B2A', fontWeight: '700', fontSize: 14 },
  heroCard: { margin: 20, backgroundColor: '#1A2B3C', borderRadius: 20, padding: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.07)' },
  greeting: { fontSize: 13, color: '#9AAFCA', marginBottom: 4 },
  greetingName: { fontSize: 22, fontWeight: '700', color: '#E8F0FB', marginBottom: 2 },
  aptText: { fontSize: 12, color: '#9AAFCA', marginBottom: 16 },
  statsRow: { flexDirection: 'row', gap: 8 },
  statBox: { flex: 1, backgroundColor: '#243447', borderRadius: 12, padding: 12 },
  statLabel: { fontSize: 10, color: '#9AAFCA', marginBottom: 4 },
  statVal: { fontSize: 15, fontWeight: '700' },
  sectionTitle: { fontSize: 11, fontWeight: '700', color: '#9AAFCA', letterSpacing: 0.8, paddingHorizontal: 20, marginBottom: 12 },
  quickGrid: { flexDirection: 'row', paddingHorizontal: 20, gap: 10, marginBottom: 24 },
  quickBtn: { flex: 1, alignItems: 'center', gap: 6 },
  quickIcon: { width: 54, height: 54, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  quickLabel: { fontSize: 10, color: '#9AAFCA', textAlign: 'center' },
  actItem: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 20, marginBottom: 10, backgroundColor: '#1A2B3C', borderRadius: 14, padding: 14, borderWidth: 1, borderColor: 'rgba(255,255,255,0.07)' },
  actTitle: { fontSize: 14, fontWeight: '500', color: '#E8F0FB', marginBottom: 2 },
  actSub: { fontSize: 12, color: '#9AAFCA' },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  badgeText: { fontSize: 11, fontWeight: '600' },
});
