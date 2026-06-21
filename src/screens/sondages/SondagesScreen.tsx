import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RootStackParamList } from '../../navigation/AppNavigator';

type Props = { navigation: NativeStackNavigationProp<RootStackParamList, 'Sondages'> };

const SONDAGES = [
  { id:'1', titre:'Rénover la salle de sport ?', description:'Budget de 50 000 DH envisagé.', totalVotes:42, expire:'15 juin 2025',
    options:[{id:'a',label:"Oui, c'est nécessaire",pct:68},{id:'b',label:'Non, pas prioritaire',pct:22},{id:'c',label:'Abstention',pct:10}], monVote:'a' },
  { id:'2', titre:'Horaires piscine — été 2025', description:"Votez pour les nouveaux horaires d'accès.", totalVotes:28, expire:'20 juin 2025',
    options:[{id:'x',label:'7h–23h (étendu)',pct:64},{id:'y',label:'8h–20h (actuel)',pct:36}], monVote:'x' },
];

export default function SondagesScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const [sondages, setSondages] = useState(SONDAGES);

  const vote = (sondageId: string, optionId: string) => {
    setSondages(prev => prev.map(s => s.id === sondageId ? { ...s, monVote: optionId } : s));
  };

  return (
    <View style={s.container}>
      <View style={[s.header, { paddingTop: insets.top + 16 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={s.backBtn}>
          <Text style={s.backText}>← Retour</Text>
        </TouchableOpacity>
        <Text style={s.title}>Sondages & Idées</Text>
      </View>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
        {sondages.map((sondage) => (
          <View key={sondage.id} style={s.card}>
            <Text style={s.cardTitle}>{sondage.titre}</Text>
            <Text style={s.cardDesc}>{sondage.description}</Text>
            {sondage.options.map((opt) => (
              <View key={opt.id}>
                <TouchableOpacity style={[s.option, sondage.monVote === opt.id && s.optionSelected]} onPress={() => vote(sondage.id, opt.id)}>
                  <View style={[s.radio, sondage.monVote === opt.id && s.radioSelected]}>
                    {sondage.monVote === opt.id && <View style={s.radioDot} />}
                  </View>
                  <Text style={s.optionLabel}>{opt.label}</Text>
                  <Text style={[s.optionPct, sondage.monVote === opt.id && { color: '#00C9A7' }]}>{opt.pct}%</Text>
                </TouchableOpacity>
                <View style={s.barWrap}><View style={[s.bar, { width: `${opt.pct}%`, backgroundColor: sondage.monVote === opt.id ? '#00C9A7' : '#243447' }]} /></View>
              </View>
            ))}
            <Text style={s.cardMeta}>{sondage.totalVotes} résidents ont voté · Expire le {sondage.expire}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0D1B2A' },
  header: { padding: 20, paddingTop: 16 },
  backBtn: { marginBottom: 8 },
  backText: { color: '#00C9A7', fontSize: 14 },
  title: { fontSize: 24, fontWeight: '700', color: '#E8F0FB' },
  card: { marginHorizontal: 20, marginBottom: 16, backgroundColor: '#1A2B3C', borderRadius: 16, padding: 18, borderWidth: 1, borderColor: 'rgba(255,255,255,0.07)' },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#E8F0FB', marginBottom: 6 },
  cardDesc: { fontSize: 13, color: '#9AAFCA', lineHeight: 20, marginBottom: 14 },
  option: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12, backgroundColor: '#243447', borderRadius: 10, marginBottom: 4, borderWidth: 1, borderColor: 'transparent' },
  optionSelected: { borderColor: '#00C9A7' },
  radio: { width: 18, height: 18, borderRadius: 9, borderWidth: 1.5, borderColor: '#9AAFCA', alignItems: 'center', justifyContent: 'center' },
  radioSelected: { borderColor: '#00C9A7' },
  radioDot: { width: 9, height: 9, borderRadius: 4.5, backgroundColor: '#00C9A7' },
  optionLabel: { flex: 1, fontSize: 13, color: '#E8F0FB' },
  optionPct: { fontSize: 13, fontWeight: '700', color: '#9AAFCA' },
  barWrap: { height: 4, backgroundColor: '#1A2B3C', borderRadius: 2, marginBottom: 8 },
  bar: { height: 4, borderRadius: 2 },
  cardMeta: { fontSize: 12, color: '#9AAFCA', marginTop: 6 },
});
