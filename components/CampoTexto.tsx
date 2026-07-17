import { KeyboardTypeOptions, StyleSheet, Text, TextInput, View } from 'react-native';

interface Props {
  etiqueta: string;
  valor: string;
  cambiar: (texto: string) => void;
  placeholder?: string;
  multiline?: boolean;
  keyboardType?: KeyboardTypeOptions;
}

export default function CampoTexto({
  etiqueta,
  valor,
  cambiar,
  placeholder,
  multiline = false,
  keyboardType = 'default',
}: Props) {
  return (
    <View style={styles.grupo}>
      <Text style={styles.etiqueta}>{etiqueta}</Text>
      <TextInput
        value={valor}
        onChangeText={cambiar}
        placeholder={placeholder}
        multiline={multiline}
        keyboardType={keyboardType}
        style={[styles.input, multiline && styles.multiline]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  grupo: { marginBottom: 14 },
  etiqueta: { fontSize: 14, fontWeight: '600', marginBottom: 6, color: '#263238' },
  input: {
    borderWidth: 1,
    borderColor: '#b9c4d0',
    borderRadius: 8,
    backgroundColor: '#ffffff',
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
  },
  multiline: { minHeight: 90, textAlignVertical: 'top' },
});
