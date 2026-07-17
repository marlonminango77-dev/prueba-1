import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Recordatorio } from '../types/Recordatorio';

interface Props {
  recordatorio: Recordatorio;
  onPress: () => void;
}

export default function Informacion({ recordatorio, onPress }: Props) {
  return (
    <TouchableOpacity
      style={styles.item}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={styles.titulo}>
        #{recordatorio.id} - {recordatorio.titulo}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  item: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d6dee8',
    padding: 14,
    borderRadius: 8,
    marginBottom: 10,
  },
  presionado: { opacity: 0.65 },
  titulo: { fontSize: 15, color: '#1f2937' },
});
