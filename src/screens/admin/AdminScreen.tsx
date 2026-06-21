import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RootStackParamList } from '../../navigation/AppNavigator';

type Props = { navigation: NativeStackNavigationProp<RootStackParamList, 'Admin'> };

export default function AdminScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const stats = [
    { label: 'Résidents', val: '48', color: '#E8F0FB' },
    { label: 'Impayés', val: '7', color: '#FF6B8A' },
    { label: 'Réclamations', val: '12', color: '#F5A623' },
    { label: 'Taux paiement', val: '85%', color: '#00C9A7' },
  ];

  const actions = [
    { icon: '➕', title: 'Créer une dépense', sub: 'Enregistrer et répartir', color: 'rgba(0,201,167,0.1)' },
    { icon: '⚖️', title: 'Répartir les charges', sub: '4 appartements concernés', color: 'rgba(245,166,35,0.1)' },
    { icon: '⚠️', title: 'Gérer les impayés', sub: '7 relances en attente', color: 'rgba(255,107,138,0.1)', badge: '7' },
    { icon: '💬', title: 'Traiter réclamations', sub: '3 en attente de réponse', color: 'rgba(99,155,255,0.1)', badge: '3' },
    { icon: '📨', title: 'Envoyer réponse', sub: 'Notifier les résidents', color: 'rgba(0,201,167,0.1)' },
    { icon: '📊', title: 'Gérer sondages', sub: 'Créer / clôturer votes', color: 'rgba(245,166,35,0.1)' },
  ];

  return (
    <View style={s.container}>
      <View style={[s.header, { paddingTop: insets.top + 16 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Text style={{ color: '#00C9A7', fontSize: 14 }}>← Retour</Text></TouchableOpacity>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
          <Text style={s.title}>Tableau Admin</Text>
          <View style={s.adminChip}><Text style={s.adminChipText}>Syndic</Text></View>
        </View>
      </View>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
        <View style={s.statsGrid}>
          {stats.map(({ label, val, color }) => (
            <View key={label} style={s.statCard}>
              <Text style={s.statLabel}>{label}</Text>
              <Text style={[s.statVal, { color }]}>{val}</Text>
            </View>
          ))}
        </View>
        <Text style={s.sectionTitle}>GESTION COMPLÈTE</Text>
        {actions.map((item, i) => (
          <View key={i} style={s.actionItem}>
            <View style={[s.actionIcon, { backgroundColor: item.color }]}><Text style={{ fontSize: 22 }}>{item.icon}</Text></View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={s.actionTitle}>{item.title}</Text>
              <Text style={s.actionSub}>{item.sub}</Text>
            </View>
            {item.badge && <View style={s.badge}><Text style={s.badgeText}>{item.badge}</Text></View>}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0D1B2A' },
  header: { padding: 20, paddingTop: 16 },
  title: { fontSize: 24, fontWeight: '700', color: '#E8F0FB' },
  adminChip: { backgroundColor: 'rgba(245,166,35,0.15)', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5, borderWidth: 1, borderColor: 'rgba(245,166,35,0.3)' },
  adminChipText: { color: '#F5A623', fontSize: 12, fontWeight: '700' },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, padding: 20, paddingTop: 0 },
  statCard: { width: '47%', backgroundColor: '#1A2B3C', borderRadius: 14, padding: 16, borderWidth: 1, borderColor: 'rgba(255,255,255,0.07)' },
  statLabel: { fontSize: 11, color: '#9AAFCA', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 6 },
  statVal: { fontSize: 22, fontWeight: '700' },
  sectionTitle: { fontSize: 11, fontWeight: '700', color: '#9AAFCA', letterSpacing: 0.8, paddingHorizontal: 20, marginBottom: 12 },
  actionItem: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 20, marginBottom: 10, backgroundColor: '#1A2B3C', borderRadius: 14, padding: 14, borderWidth: 1, borderColor: 'rgba(255,255,255,0.07)' },
  actionIcon: { width: 46, height: 46, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  actionTitle: { fontSize: 14, fontWeight: '500', color: '#E8F0FB' },
  actionSub: { fontSize: 12, color: '#9AAFCA', marginTop: 2 },
  badge: { backgroundColor: 'rgba(255,107,138,0.15)', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 4 },
  badgeText: { color: '#FF6B8A', fontSize: 11, fontWeight: '700' },
});
