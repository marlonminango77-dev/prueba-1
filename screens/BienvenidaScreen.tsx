import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Image, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function BienvenidaScreen({ navigation }: any) {
  return (
    <View style={styles.safe}>
      <View style={styles.contenedor}>
        <Text style={styles.nombre}>Bienvenidos</Text>
        <Text style={styles.nombre}>Marlon Minango</Text>
        <Image source={require('../assets/bienvenida.png')} style={styles.imagen} resizeMode="contain" />
        <TouchableOpacity style={styles.boton} onPress={() => navigation.replace('Principal')}>
          <Text style={styles.textoBoton}>Ingresar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { 
    flex: 1, 
    backgroundColor: '#f4f7fb' 
  },
  contenedor: { 
    flex: 1, 
    alignItems: 'center', 
    justifyContent: 'center', 
    padding: 24 },
  nombre: { 
    fontSize: 27, 
    fontWeight: '700', 
    color: '#1f2937', 
    marginBottom: 20 
  },
  imagen: { 
    width: '100%', 
    height: 250, 
    marginBottom: 18 
  },
  boton: {
    marginTop: 32,
    backgroundColor: '#1f5fa8',
    paddingVertical: 13,
    paddingHorizontal: 48,
    borderRadius: 9,
  },
  textoBoton: { 
    color: '#ffffff', 
    fontSize: 16, 
    fontWeight: '700' },
});
