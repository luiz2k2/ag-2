// Aluno(os): Luiz H. e Isabella M.

import React from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function CartaoPerfil({ nome, profissao, cidade, email }) {
  function handleEnviarEmail() {
    Alert.alert('Aviso', `E-mail enviado para: ${email}`);
  }

  return (
    <View style={styles.card}>
      <Text style={styles.nome}>{nome.toUpperCase()}</Text>
      <Text style={styles.profissao}>{profissao}</Text>
      <Text style={styles.cidade}>{cidade}</Text>
      <Text style={styles.email}>{email}</Text>

      <TouchableOpacity style={styles.botao} onPress={handleEnviarEmail}>
        <Text style={styles.botaoTexto}>Enviar E-mail</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '85%',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.18,
    shadowRadius: 5,
    elevation: 5,
  },
  nome: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 10,
  },
  profissao: {
    fontSize: 18,
    color: '#374151',
    marginBottom: 4,
  },
  cidade: {
    fontSize: 16,
    color: '#6B7280',
    marginBottom: 4,
  },
  email: {
    fontSize: 15,
    color: '#2563EB',
    marginBottom: 18,
  },
  botao: {
    backgroundColor: '#0EA5E9',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  botaoTexto: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});
