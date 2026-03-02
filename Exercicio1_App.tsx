import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function App() {
  const [idade, setIdade] = useState('');
  const [resultado, setResultado] = useState('');

  function verificarIdade() {
    const idadeNum = parseInt(idade);

    if (isNaN(idadeNum) || idadeNum < 0) {
      setResultado('Por favor, informe uma idade válida.');
      return;
    }

    if (idadeNum >= 18) {
      setResultado(`Com ${idadeNum} anos, você é MAIOR de idade. ✅`);
    } else {
      setResultado(`Com ${idadeNum} anos, você é MENOR de idade. ❌`);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Verificador de Idade</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite sua idade"
        keyboardType="numeric"
        value={idade}
        onChangeText={setIdade}
      />

      <TouchableOpacity style={styles.botao} onPress={verificarIdade}>
        <Text style={styles.botaoTexto}>Verificar</Text>
      </TouchableOpacity>

      {resultado !== '' && (
        <Text style={styles.resultado}>{resultado}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#f5f5f5',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 32,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
    marginBottom: 16,
  },
  botao: {
    backgroundColor: '#4CAF50',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
  },
  botaoTexto: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resultado: {
    marginTop: 24,
    fontSize: 18,
    textAlign: 'center',
  },
});
