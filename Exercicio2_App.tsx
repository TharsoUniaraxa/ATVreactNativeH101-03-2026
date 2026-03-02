import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

function classificarIMC(imc: number): string {
  if (imc < 18.5) return 'Abaixo do peso';
  if (imc < 25.0) return 'Peso normal';
  if (imc < 30.0) return 'Sobrepeso';
  if (imc < 35.0) return 'Obesidade Grau I';
  if (imc < 40.0) return 'Obesidade Grau II';
  return 'Obesidade Grau III (Mórbida)';
}

export default function App() {
  const [peso, setPeso] = useState('');
  const [altura, setAltura] = useState('');
  const [imc, setImc] = useState<number | null>(null);
  const [classificacao, setClassificacao] = useState('');

  function calcularIMC() {
    const pesoNum = parseFloat(peso.replace(',', '.'));
    const alturaNum = parseFloat(altura.replace(',', '.'));

    if (isNaN(pesoNum) || isNaN(alturaNum) || alturaNum <= 0) {
      setImc(null);
      setClassificacao('Por favor, informe valores válidos.');
      return;
    }

    const resultado = pesoNum / (alturaNum * alturaNum);
    setImc(resultado);
    setClassificacao(classificarIMC(resultado));
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Calculadora de IMC</Text>

      <TextInput
        style={styles.input}
        placeholder="Peso (kg) — ex: 70.5"
        keyboardType="decimal-pad"
        value={peso}
        onChangeText={setPeso}
      />

      <TextInput
        style={styles.input}
        placeholder="Altura (m) — ex: 1.75"
        keyboardType="decimal-pad"
        value={altura}
        onChangeText={setAltura}
      />

      <TouchableOpacity style={styles.botao} onPress={calcularIMC}>
        <Text style={styles.botaoTexto}>Calcular</Text>
      </TouchableOpacity>

      {imc !== null && (
        <View style={styles.resultadoBox}>
          <Text style={styles.imcValor}>IMC: {imc.toFixed(2)}</Text>
          <Text style={styles.imcClassificacao}>{classificacao}</Text>
        </View>
      )}

      {imc === null && classificacao !== '' && (
        <Text style={styles.erro}>{classificacao}</Text>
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
    backgroundColor: '#2196F3',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
  },
  botaoTexto: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resultadoBox: {
    marginTop: 24,
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    elevation: 2,
    width: '100%',
  },
  imcValor: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  imcClassificacao: {
    fontSize: 18,
    color: '#555',
  },
  erro: {
    marginTop: 16,
    color: 'red',
    fontSize: 16,
  },
});
