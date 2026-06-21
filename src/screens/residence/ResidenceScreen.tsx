import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const ESPACES = [
  { id:'1', nom:'Piscine', horaires:'8h–22h', emoji:'🏊', disponible:true },
  { id:'2', nom:'Salle de sport', horaires:'6h–23h', emoji:'🏋️', disponible:false },
  { id:'3', nom:'Salle commune', horaires:'Sur réservation', emoji:'🏡', disponible:true },
  { id:'4', nom:'Parking visiteur', horaires:'4 places · Niv -1', emoji:'🅿️', disponible:true },
];

export default function ResidenceScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={s.container}>
      <View style={[s.header, { paddingTop: insets.top + 16 }]}><Text style={s.title}>Résidence</Text></View>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
        <Text style={s.sectionTitle}>ESPACES COMMUNS</Text>
        <View style={s.espacesGrid}>
          {ESPACES.map((e) => (
            <TouchableOpacity key={e.id} style={s.espaceCard} onPress={() => Alert.alert(e.nom, e.disponible ? 'Disponible — Voulez-vous réserver ?' : 'Actuellement occupé.')}>
              <Text style={s.espaceEmoji}>{e.emoji}</Text>
              <Text style={s.espaceName}>{e.nom}</Text>
              <Text style={s.espaceHoraires}>{e.horaires}</Text>
              <View style={[s.disponBadge, !e.disponible && s.occupeBadge]}>
                <Text style={[s.disponText, !e.disponible && s.occupeText]}>{e.disponible ? '✓ Disponible' : '⏱ Occupé'}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={s.sectionTitle}>MES RÉSERVATIONS</Text>
        {[
          { espace: 'Piscine', date: '7 juin 10h–12h', statut: 'Confirmé' },
          { espace: 'Salle commune', date: '20 juin 18h–21h', statut: 'En attente' },
        ].map((r, i) => (
          <View key={i} style={s.reservItem}>
            <Text style={{ fontSize: 24 }}>📅</Text>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={s.reservName}>{r.espace}</Text>
              <Text style={s.reservDate}>{r.date}</Text>
            </View>
            <View style={[s.reservBadge, r.statut === 'Confirmé' && s.reservOk]}>
              <Text style={[s.reservBadgeText, r.statut === 'Confirmé' && { color: '#00C9A7' }]}>{r.statut}</Text>
            </View>
          </View>
        ))}

        <Text style={s.sectionTitle}>NOTIFICATIONS</Text>
        {[
          { title: "Coupure d'eau prévue", body: 'Le 12 juin de 8h à 14h pour travaux.', unread: true },
          { title: 'Assemblée générale', body: 'Convocation pour le 20 juin à 18h.', unread: false },
          { title: 'Maintenance ascenseur', body: 'Intervention prévue demain 8h–12h.', unread: true },
        ].map((n, i) => (
          <View key={i} style={s.notifItem}>
            <View style={[s.notifDot, !n.unread && { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.1)' }]} />
            <View style={{ flex: 1 }}>
              <Text style={s.notifTitle}>{n.title}</Text>
              <Text style={s.notifBody}>{n.body}</Text>
            </View>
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
  sectionTitle: { fontSize: 11, fontWeight: '700', color: '#9AAFCA', letterSpacing: 0.8, paddingHorizontal: 20, marginBottom: 12 },
  espacesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, paddingHorizontal: 20, marginBottom: 24 },
  espaceCard: { width: '47%', backgroundColor: '#1A2B3C', borderRadius: 16, padding: 14, borderWidth: 1, borderColor: 'rgba(255,255,255,0.07)' },
  espaceEmoji: { fontSize: 32, marginBottom: 8 },
  espaceName: { fontSize: 14, fontWeight: '600', color: '#E8F0FB', marginBottom: 4 },
  espaceHoraires: { fontSize: 11, color: '#9AAFCA', marginBottom: 8 },
  disponBadge: { backgroundColor: 'rgba(0,201,167,0.1)', borderRadius: 20, paddingHorizontal: 8, paddingVertical: 3, alignSelf: 'flex-start' },
  occupeBadge: { backgroundColor: 'rgba(255,107,138,0.1)' },
  disponText: { fontSize: 10, color: '#00C9A7', fontWeight: '600' },
  occupeText: { color: '#FF6B8A' },
  reservItem: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 20, marginBottom: 10, backgroundColor: '#1A2B3C', borderRadius: 14, padding: 14, borderWidth: 1, borderColor: 'rgba(255,255,255,0.07)' },
  reservName: { fontSize: 14, fontWeight: '500', color: '#E8F0FB' },
  reservDate: { fontSize: 12, color: '#9AAFCA', marginTop: 2 },
  reservBadge: { backgroundColor: 'rgba(245,166,35,0.15)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  reservOk: { backgroundColor: 'rgba(0,201,167,0.15)' },
  reservBadgeText: { fontSize: 11, fontWeight: '600', color: '#F5A623' },
  notifItem: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, paddingHorizontal: 20, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.07)' },
  notifDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#00C9A7', marginTop: 5, flexShrink: 0 },
  notifTitle: { fontSize: 14, fontWeight: '500', color: '#E8F0FB', marginBottom: 3 },
  notifBody: { fontSize: 12, color: '#9AAFCA', lineHeight: 18 },
});
