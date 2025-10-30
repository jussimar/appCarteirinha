// App.tsx (versão unificada)
// App React Native + Expo (TypeScript)
// Liga São Paulo de Judô - Carteirinha Digital Unificada
// Paleta: preto, vermelho, branco | Inclui logos LSPJ e LNJ

import React, { useRef, useState } from 'react';
import { SafeAreaView, ScrollView, View, Text, TextInput, TouchableOpacity, Image, StyleSheet, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import QRCode from 'react-native-qrcode-svg';
import ViewShot, { captureRef } from 'react-native-view-shot';

// ====== Cores ======
const colors = {
  black: '#111111',
  red: '#E53935',
  white: '#FFFFFF',
  gray: '#CCCCCC',
  green: '#2ECC71',
  gradientBar: ['#FFFFFF', '#F44336', '#FF9800', '#FFEB3B', '#4CAF50', '#1E88E5', '#673AB7', '#3E2723', '#000000']
};

// ====== Mock das logos ======
const logoLSPJ = require('./assets/lspj-logo.jpg');
const logoLNJ = require('./assets/lnj-logo.png');
const avatarPlaceholder = require('./assets/avatar.jpg');

// ====== Tipo ======
interface Athlete {
  nome: string;
  registro: string;
  nasc: string;
  graduacao: string;
  categoria: string;
  peso: string;
  validade: string;
  status: 'ATIVO' | 'INATIVO';
  emitidaEm: string;
  hash: string;
}

export default function App() {
  const [athlete, setAthlete] = useState<Athlete>({
    nome: 'JOÃO SILVA SANTOS',
    registro: 'LSPJ-2024-001234',
    nasc: '15/03/1995',
    graduacao: '1º KYU',
    categoria: 'ADULTO MASCULINO',
    peso: 'Super Ligeiro',
    validade: '31/12/2024',
    status: 'ATIVO',
    emitidaEm: '15/01/2024',
    hash: '7f8a9b2c3d4e5f6g7h8i'
  });

  const cardRef = useRef<View>(null);

  const saveCard = async () => {
    try {
      const uri = await captureRef(cardRef, { format: 'png', quality: 1 });
      Alert.alert('Carteirinha gerada', `Imagem salva: ${uri}`);
    } catch (e) {
      Alert.alert('Erro', 'Não foi possível capturar a carteirinha.');
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.black }}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={styles.header}>LSPJ – Carteira Digital de Atleta</Text>

        

        {/* Carteirinha Unificada */}
        <ViewShot ref={cardRef} style={{ alignItems: 'center', marginTop: 20 }}>
          <LinearGradient colors={[colors.black, '#1A1A1A']} style={styles.card}>

            {/* Cabeçalho */}
            <View style={styles.topRow}>
              <Image source={logoLSPJ} style={styles.logoLeft} />
              <Image source={logoLNJ} style={styles.logoRight} />
            </View>

            <Text style={styles.cardTitle}>CARTEIRA DE ATLETA</Text>
            <Text style={styles.subtitle}>Liga São Paulo de Judô</Text>

            {/* Identificação */}
            <View style={styles.row}>
              <Image source={avatarPlaceholder} style={styles.avatar} />
              <View style={{ flex: 1, marginLeft: 16 }}>
                <LabelValue label='NOME' value={athlete.nome} />
                <LabelValue label='REGISTRO' value={athlete.registro} />
                <LabelValue label='NASCIMENTO' value={athlete.nasc} />
                <LabelValue label='GRADUAÇÃO' value={athlete.graduacao} />
              </View>
            </View>

            {/* Dados técnicos */}
            <View style={styles.infoRow}>
              <LabelValue label='CATEGORIA' value={athlete.categoria} />
              <LabelValue label='PESO' value={athlete.peso} />
            </View>
            <View style={styles.infoRow}>
              <LabelValue label='VALIDADE' value={athlete.validade} />
              <LabelValue label='STATUS' value={athlete.status} statusDot />
            </View>

          

            {/* QR Code */}
            <View style={styles.qrBox}>
              <QRCode value={JSON.stringify(athlete)} size={90} color={colors.black} backgroundColor='white' />
              <Text style={styles.qrCaption}>Verificação Digital</Text>
              <Text style={styles.hashText}>Hash: {athlete.hash}</Text>
            </View>

            {/* Regulamento */}
            <View style={{ marginTop: 12 }}>
              <Text style={styles.rulesTitle}>OBRIGAÇÕES DO ATLETA:</Text>
              {['Portar sempre durante competições', 'Manter dados atualizados', 'Seguir código de ética do judô', 'Respeitar regulamentos da LSPJ/LNJ'].map((txt, i) => (
                <Text key={i} style={styles.rulesText}>• {txt}</Text>
              ))}
            </View>

            <View style={{ marginTop: 12 }}>
              <Text style={styles.contact}>✉️ contato@lspj.com.br</Text>
              <Text style={styles.contact}>📞 (11) 9999-9999</Text>
              <Text style={styles.contact}>🌐 www.lspj.com.br</Text>
            </View>

          </LinearGradient>
        </ViewShot>

        <TouchableOpacity style={styles.button} onPress={saveCard}>
          <Text style={styles.buttonText}>Salvar imagem da Carteirinha</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

// ====== Componentes auxiliares ======
const Input = ({ label, value, onChangeText }: { label: string; value: string; onChangeText: (v: string) => void; }) => (
  <View style={{ marginBottom: 10 }}>
    <Text style={{ color: colors.white, fontWeight: '700', marginBottom: 4 }}>{label}</Text>
    <TextInput style={styles.input} value={value} onChangeText={onChangeText} placeholderTextColor={colors.gray} />
  </View>
);

const LabelValue = ({ label, value, statusDot }: { label: string; value: string; statusDot?: boolean; }) => (
  <View style={{ marginBottom: 4 }}>
    <Text style={styles.label}>{label}</Text>
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      {statusDot && <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: colors.green, marginRight: 6 }} />}
      <Text style={styles.value}>{value}</Text>
    </View>
  </View>
);

// ====== Estilos ======
const styles = StyleSheet.create({
  header: { color: colors.white, fontSize: 20, fontWeight: '800', marginBottom: 10, textAlign: 'center' },
  form: { backgroundColor: '#1C1C1C', padding: 14, borderRadius: 10, marginBottom: 20 },
  input: { backgroundColor: '#2A2A2A', borderColor: '#444', borderWidth: 1, padding: 10, borderRadius: 8, color: colors.white },
  card: { width: 340, borderRadius: 20, padding: 16, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 10, elevation: 3 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', alignItems: 'center' },
  logoLeft: { width: 60, height: 60, resizeMode: 'contain' },
  logoRight: { width: 60, height: 60, resizeMode: 'contain' },
  cardTitle: { color: colors.white, fontSize: 20, fontWeight: '900', marginTop: 4 },
  subtitle: { color: colors.gray, fontSize: 14, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center', width: '100%' },
  avatar: { width: 100, height: 120, borderRadius: 10, backgroundColor: '#555' },
  label: { color: colors.gray, fontSize: 11, fontWeight: '600' },
  value: { color: colors.white, fontSize: 15, fontWeight: '700' },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginTop: 6 },
  sectionTitle: { color: colors.gray, fontWeight: '700', marginTop: 12, marginBottom: 6 },
  beltBar: { width: '100%', height: 12, borderRadius: 6, overflow: 'hidden' },
  qrBox: { alignItems: 'center', marginTop: 12, backgroundColor: colors.white, padding: 10, borderRadius: 10 },
  qrCaption: { fontSize: 12, color: colors.black, marginTop: 4 },
  hashText: { fontSize: 11, color: colors.black, marginTop: 2 },
  rulesTitle: { color: colors.gray, fontWeight: '700', fontSize: 13, marginBottom: 4 },
  rulesText: { color: colors.white, fontSize: 13 },
  contact: { color: colors.gray, fontSize: 13, textAlign: 'center' },
  button: { backgroundColor: colors.red, padding: 14, borderRadius: 10, marginTop: 20 },
  buttonText: { color: colors.white, textAlign: 'center', fontWeight: '800' }
});
