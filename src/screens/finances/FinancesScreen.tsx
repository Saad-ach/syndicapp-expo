import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuthStore } from '../../store/authStore';

const CHARGES = [
  { id: '1', nom: 'Maintenance ascenseur', echeance: '15 juin 2025', montant: 450, statut: 'EN_ATTENTE' },
  { id: '2', nom: 'Eau commune', echeance: '01 juillet 2025', montant: 1000, statut: 'IMPAYE' },
  { id: '3', nom: 'Électricité parties communes', echeance: '05 mai 2025', montant: 800, statut: 'PAYE' },
  { id: '4', nom: 'Jardinage & espaces verts', echeance: '02 avril 2025', montant: 600, statut: 'PAYE' },
];

export default function FinancesScreen() {
  const insets = useSafeAreaInsets();
  const { user } = useAuthStore();
  const [charges, setCharges] = useState(CHARGES);
  const isAdmin = user?.role === 'ADMIN_SYNDIC';

  const handlePayer = (id: string) => {
    setCharges(prev => prev.map(c => c.id === id ? { ...c, statut: 'PAYE' } : c));
    Alert.alert('Succès ✓', 'Paiement confirmé !');
  };

  const duTotal = charges.filter(c => c.statut !== 'PAYE').reduce((s, c) => s + c.montant, 0);
  const payeTotal = charges.filter(c => c.statut === 'PAYE').reduce((s, c) => s + c.montant, 0);

  return (
    <View style={s.container}>
      <View style={[s.header, { paddingTop: insets.top + 16 }]}><Text style={s.title}>Finances & Charges</Text></View>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
        <View style={s.statsGrid}>
          {[
            { label: 'Total dû', val: `${duTotal} DH`, color: '#FF6B8A' },
            { label: 'Payé 2025', val: `${payeTotal} DH`, color: '#00C9A7' },
            { label: 'Impayés', val: charges.filter(c => c.statut === 'IMPAYE').length.toString(), color: '#FF6B8A' },
            { label: 'Prochain', val: '15 juin', color: '#F5A623' },
          ].map(({ label, val, color }) => (
            <View key={label} style={s.statCard}>
              <Text style={s.statLabel}>{label}</Text>
              <Text style={[s.statVal, { color }]}>{val}</Text>
            </View>
          ))}
        </View>

        <Text style={s.sectionTitle}>MES CHARGES</Text>
        {charges.map((charge) => (
          <View key={charge.id} style={s.chargeItem}>
            <View style={s.chargeIcon}><Text style={{ fontSize: 20 }}>💳</Text></View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={s.chargeName}>{charge.nom}</Text>
              <Text style={s.chargeDue}>Échéance : {charge.echeance}</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={s.chargeAmount}>{charge.montant} DH</Text>
              {charge.statut !== 'PAYE' ? (
                <TouchableOpacity onPress={() => handlePayer(charge.id)} style={s.payBtn}>
                  <Text style={s.payBtnText}>Payer</Text>
                </TouchableOpacity>
              ) : (
                <Text style={{ color: '#00C9A7', fontSize: 12, marginTop: 4 }}>Payé ✓</Text>
              )}
            </View>
          </View>
        ))}

        {isAdmin && (
          <>
            <Text style={s.sectionTitle}>ADMINISTRATION</Text>
            <View style={s.adminCard}>
              <Text style={s.adminBadge}>Admin Syndic</Text>
              <Text style={s.adminTitle}>Gestion financière</Text>
              <View style={{ gap: 10 }}>
                <TouchableOpacity style={s.adminBtn}><Text style={s.adminBtnText}>➕ Créer dépense</Text></TouchableOpacity>
                <TouchableOpacity style={[s.adminBtn, { backgroundColor: '#243447' }]}><Text style={[s.adminBtnText, { color: '#9AAFCA' }]}>⚖️ Répartir charges</Text></TouchableOpacity>
                <TouchableOpacity style={[s.adminBtn, { backgroundColor: 'rgba(255,107,138,0.1)' }]}><Text style={[s.adminBtnText, { color: '#FF6B8A' }]}>⚠️ Gérer impayés</Text></TouchableOpacity>
              </View>
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0D1B2A' },
  header: { padding: 20, paddingTop: 16 },
  title: { fontSize: 24, fontWeight: '700', color: '#E8F0FB' },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, padding: 20, paddingTop: 0 },
  statCard: { width: '47%', backgroundColor: '#1A2B3C', borderRadius: 14, padding: 16, borderWidth: 1, borderColor: 'rgba(255,255,255,0.07)' },
  statLabel: { fontSize: 11, color: '#9AAFCA', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 6 },
  statVal: { fontSize: 20, fontWeight: '700' },
  sectionTitle: { fontSize: 11, fontWeight: '700', color: '#9AAFCA', letterSpacing: 0.8, paddingHorizontal: 20, marginBottom: 12 },
  chargeItem: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 20, marginBottom: 10, backgroundColor: '#1A2B3C', borderRadius: 14, padding: 14, borderWidth: 1, borderColor: 'rgba(255,255,255,0.07)' },
  chargeIcon: { width: 42, height: 42, borderRadius: 12, backgroundColor: 'rgba(0,201,167,0.1)', alignItems: 'center', justifyContent: 'center' },
  chargeName: { fontSize: 14, fontWeight: '500', color: '#E8F0FB' },
  chargeDue: { fontSize: 12, color: '#9AAFCA', marginTop: 2 },
  chargeAmount: { fontSize: 15, fontWeight: '700', color: '#E8F0FB' },
  payBtn: { backgroundColor: '#00C9A7', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 5, marginTop: 4 },
  payBtnText: { color: '#0D1B2A', fontSize: 12, fontWeight: '700' },
  adminCard: { margin: 20, backgroundColor: '#1A2B3C', borderRadius: 16, padding: 18, borderWidth: 1, borderColor: 'rgba(245,166,35,0.2)' },
  adminBadge: { fontSize: 11, color: '#F5A623', fontWeight: '700', marginBottom: 8 },
  adminTitle: { fontSize: 16, fontWeight: '600', color: '#E8F0FB', marginBottom: 14 },
  adminBtn: { backgroundColor: 'rgba(0,201,167,0.1)', borderRadius: 10, padding: 12, alignItems: 'center' },
  adminBtnText: { color: '#00C9A7', fontSize: 14, fontWeight: '600' },
});
