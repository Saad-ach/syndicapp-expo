import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, Alert, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuthStore } from '../../store/authStore';

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nom, setNom] = useState('');
  const [appartement, setAppartement] = useState('');
  const [role, setRole] = useState<'RESIDENT' | 'ADMIN_SYNDIC'>('RESIDENT');
  const { login, register, isLoading } = useAuthStore();

  const handleLogin = async () => {
    if (!email || !password) { Alert.alert('Erreur', 'Remplissez tous les champs'); return; }
    await login(email, password, role);
  };

  const handleRegister = async () => {
    if (!nom || !email || !password) { Alert.alert('Erreur', 'Remplissez tous les champs'); return; }
    await register({ nom, email, password, role, appartement });
  };

  return (
    <ScrollView style={s.container} contentContainerStyle={{ flexGrow: 1, paddingTop: insets.top }}>
      <View style={s.hero}>
        <View style={s.logoBox}><Text style={{ fontSize: 32 }}>🏢</Text></View>
        <Text style={s.appName}>SyndicApp</Text>
        <Text style={s.tagline}>Gestion de résidence intelligente</Text>
      </View>

      <View style={s.form}>
        <View style={s.tabRow}>
          <TouchableOpacity style={[s.tabBtn, tab === 'login' && s.tabActive]} onPress={() => setTab('login')}>
            <Text style={[s.tabText, tab === 'login' && s.tabTextActive]}>Connexion</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[s.tabBtn, tab === 'register' && s.tabActive]} onPress={() => setTab('register')}>
            <Text style={[s.tabText, tab === 'register' && s.tabTextActive]}>Créer compte</Text>
          </TouchableOpacity>
        </View>

        <Text style={s.label}>JE SUIS</Text>
        <View style={s.roleRow}>
          <TouchableOpacity style={[s.roleBtn, role === 'RESIDENT' && s.roleBtnActive]} onPress={() => setRole('RESIDENT')}>
            <Text style={[s.roleText, role === 'RESIDENT' && s.roleTextActive]}>👤 Résident</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[s.roleBtn, role === 'ADMIN_SYNDIC' && s.roleBtnActive]} onPress={() => setRole('ADMIN_SYNDIC')}>
            <Text style={[s.roleText, role === 'ADMIN_SYNDIC' && s.roleTextActive]}>🛡️ Admin Syndic</Text>
          </TouchableOpacity>
        </View>

        {tab === 'register' && (
          <>
            <Text style={s.label}>NOM COMPLET</Text>
            <TextInput style={s.input} value={nom} onChangeText={setNom} placeholder="Mohammed Alami" placeholderTextColor="#8A9BB0" />
            <Text style={s.label}>APPARTEMENT</Text>
            <TextInput style={s.input} value={appartement} onChangeText={setAppartement} placeholder="Appt. 3B — Résidence Atlas" placeholderTextColor="#8A9BB0" />
          </>
        )}

        <Text style={s.label}>EMAIL</Text>
        <TextInput style={s.input} value={email} onChangeText={setEmail} placeholder="votre@email.com" placeholderTextColor="#8A9BB0" keyboardType="email-address" autoCapitalize="none" />
        <Text style={s.label}>MOT DE PASSE</Text>
        <TextInput style={s.input} value={password} onChangeText={setPassword} placeholder="••••••••" placeholderTextColor="#8A9BB0" secureTextEntry />

        <TouchableOpacity style={s.btn} onPress={tab === 'login' ? handleLogin : handleRegister} disabled={isLoading}>
          {isLoading ? <ActivityIndicator color="#0D1B2A" /> : <Text style={s.btnText}>{tab === 'login' ? 'Se connecter' : 'Créer mon compte'}</Text>}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0D1B2A' },
  hero: { height: 240, alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 28 },
  logoBox: { width: 68, height: 68, borderRadius: 20, backgroundColor: '#00C9A7', alignItems: 'center', justifyContent: 'center', marginBottom: 14 },
  appName: { fontSize: 30, color: '#E8F0FB', fontWeight: '700', marginBottom: 6 },
  tagline: { fontSize: 13, color: '#9AAFCA' },
  form: { flex: 1, padding: 24 },
  tabRow: { flexDirection: 'row', backgroundColor: '#1A2B3C', borderRadius: 10, padding: 4, marginBottom: 22 },
  tabBtn: { flex: 1, padding: 9, borderRadius: 8, alignItems: 'center' },
  tabActive: { backgroundColor: '#00C9A7' },
  tabText: { fontSize: 13, fontWeight: '600', color: '#9AAFCA' },
  tabTextActive: { color: '#0D1B2A' },
  roleRow: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  roleBtn: { flex: 1, padding: 12, borderRadius: 10, borderWidth: 1, borderColor: 'rgba(255,255,255,0.07)', backgroundColor: '#1A2B3C', alignItems: 'center' },
  roleBtnActive: { borderColor: '#00C9A7', backgroundColor: 'rgba(0,201,167,0.1)' },
  roleText: { color: '#9AAFCA', fontSize: 13, fontWeight: '500' },
  roleTextActive: { color: '#00C9A7' },
  label: { fontSize: 11, color: '#9AAFCA', fontWeight: '600', letterSpacing: 0.5, marginBottom: 6, textTransform: 'uppercase' },
  input: { backgroundColor: '#1A2B3C', borderWidth: 1, borderColor: 'rgba(255,255,255,0.07)', borderRadius: 10, padding: 14, fontSize: 14, color: '#E8F0FB', marginBottom: 14 },
  btn: { backgroundColor: '#00C9A7', borderRadius: 10, padding: 16, alignItems: 'center', marginTop: 8 },
  btnText: { color: '#0D1B2A', fontSize: 15, fontWeight: '700' },
});
