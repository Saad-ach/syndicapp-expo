import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Modal, TextInput, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuthStore } from '../../store/authStore';

const STATUS_COLORS: any = { SOUMIS: '#F5A623', EN_COURS: '#639BFF', RESOLU: '#00C9A7' };
const STATUS_LABELS: any = { SOUMIS: 'Soumis', EN_COURS: 'En cours', RESOLU: 'Résolu' };

const MOCK = [
  { id: '1', titre: 'Ascenseur en panne — Bât. A', description: "L'ascenseur est hors service depuis 3 jours.", statut: 'EN_COURS', numero: 'RC-0042', date: '01 juin 2025', steps: 2 },
  { id: '2', titre: "Fuite d'eau — Couloir 2e étage", description: 'Fuite importante signalée et réparée.', statut: 'RESOLU', numero: 'RC-0038', date: '25 mai 2025', steps: 4 },
  { id: '3', titre: 'Parking — Éclairage défaillant', description: 'Plusieurs lampadaires hors service.', statut: 'SOUMIS', numero: 'RC-0044', date: '03 juin 2025', steps: 1 },
];

export default function ReclamationsScreen() {
  const insets = useSafeAreaInsets();
  const { user } = useAuthStore();
  const [reclamations, setReclamations] = useState(MOCK);
  const [showModal, setShowModal] = useState(false);
  const [titre, setTitre] = useState('');
  const [description, setDescription] = useState('');
  const isAdmin = user?.role === 'ADMIN_SYNDIC';

  const handleCreate = () => {
    if (!titre || !description) { Alert.alert('Erreur', 'Remplissez tous les champs'); return; }
    const newR = { id: Date.now().toString(), titre, description, statut: 'SOUMIS', numero: `RC-00${50 + reclamations.length}`, date: 'Aujourd\'hui', steps: 1 };
    setReclamations(prev => [newR, ...prev]);
    setShowModal(false); setTitre(''); setDescription('');
    Alert.alert('Succès', 'Réclamation soumise !');
  };

  const handleResolve = (id: string) => {
    setReclamations(prev => prev.map(r => r.id === id ? { ...r, statut: 'RESOLU', steps: 4 } : r));
  };

  return (
    <View style={s.container}>
      <View style={[s.header, { paddingTop: insets.top + 16 }]}>
        <Text style={s.title}>Réclamations</Text>
        <TouchableOpacity style={s.addBtn} onPress={() => setShowModal(true)}>
          <Text style={s.addBtnText}>+ Nouveau</Text>
        </TouchableOpacity>
      </View>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
        {reclamations.map((r) => (
          <View key={r.id} style={s.card}>
            <View style={s.cardHeader}>
              <Text style={[s.cardTitle, { flex: 1, marginRight: 8 }]}>{r.titre}</Text>
              <View style={[s.statusBadge, { backgroundColor: `${STATUS_COLORS[r.statut]}22` }]}>
                <Text style={[s.statusText, { color: STATUS_COLORS[r.statut] }]}>{STATUS_LABELS[r.statut]}</Text>
              </View>
            </View>
            <Text style={s.cardDesc}>{r.description}</Text>
            <View style={s.stepsRow}>
              {[1,2,3,4].map(i => <View key={i} style={[s.stepDot, i <= r.steps && s.stepDone]} />)}
            </View>
            <View style={s.cardFooter}>
              <Text style={s.cardDate}>#{r.numero} · {r.date}</Text>
              {isAdmin && r.statut !== 'RESOLU' && (
                <TouchableOpacity onPress={() => handleResolve(r.id)}>
                  <Text style={{ color: '#00C9A7', fontSize: 12 }}>Marquer résolu ✓</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        ))}
      </ScrollView>

      <Modal visible={showModal} transparent animationType="slide">
        <View style={s.modalBg}>
          <View style={s.modalCard}>
            <Text style={s.modalTitle}>Nouvelle réclamation</Text>
            <TextInput style={s.input} placeholder="Titre" placeholderTextColor="#8A9BB0" value={titre} onChangeText={setTitre} />
            <TextInput style={[s.input, { height: 100, textAlignVertical: 'top' }]} placeholder="Description détaillée..." placeholderTextColor="#8A9BB0" value={description} onChangeText={setDescription} multiline />
            <View style={{ flexDirection: 'row', gap: 12 }}>
              <TouchableOpacity style={s.cancelBtn} onPress={() => setShowModal(false)}><Text style={{ color: '#9AAFCA', fontSize: 14 }}>Annuler</Text></TouchableOpacity>
              <TouchableOpacity style={s.submitBtn} onPress={handleCreate}><Text style={{ color: '#0D1B2A', fontWeight: '700', fontSize: 14 }}>Soumettre</Text></TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0D1B2A' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, paddingTop: 16 },
  title: { fontSize: 24, fontWeight: '700', color: '#E8F0FB' },
  addBtn: { backgroundColor: '#00C9A7', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 8 },
  addBtnText: { color: '#0D1B2A', fontWeight: '700', fontSize: 13 },
  card: { marginHorizontal: 20, marginBottom: 12, backgroundColor: '#1A2B3C', borderRadius: 14, padding: 14, borderWidth: 1, borderColor: 'rgba(255,255,255,0.07)' },
  cardHeader: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 8 },
  cardTitle: { fontSize: 14, fontWeight: '600', color: '#E8F0FB' },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  statusText: { fontSize: 11, fontWeight: '700' },
  cardDesc: { fontSize: 12, color: '#9AAFCA', lineHeight: 18, marginBottom: 10 },
  stepsRow: { flexDirection: 'row', gap: 6, marginBottom: 10 },
  stepDot: { flex: 1, height: 4, borderRadius: 2, backgroundColor: '#243447' },
  stepDone: { backgroundColor: '#00C9A7' },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardDate: { fontSize: 11, color: '#9AAFCA' },
  modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'flex-end' },
  modalCard: { backgroundColor: '#1A2B3C', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24 },
  modalTitle: { fontSize: 20, fontWeight: '700', color: '#E8F0FB', marginBottom: 20 },
  input: { backgroundColor: '#0D1B2A', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', borderRadius: 10, padding: 14, fontSize: 14, color: '#E8F0FB', marginBottom: 14 },
  cancelBtn: { flex: 1, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', borderRadius: 10, padding: 14, alignItems: 'center' },
  submitBtn: { flex: 2, backgroundColor: '#00C9A7', borderRadius: 10, padding: 14, alignItems: 'center' },
});
