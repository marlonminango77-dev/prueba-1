import { useEffect, useState } from 'react';
import { Alert, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';


interface Personaje {
  id: string;
  name: string;
  description: string;
  image: string;
  atributos: string[];
}

export default function Screen4Api() {
  const [personajes, setPersonajes] = useState<Personaje[]>([]);
  

  async function cargarPersonajes() {
    
      const respuesta = await fetch(
        'https://jritsqmet.github.io/web-api/crash.json',
      );
      const datos = (await respuesta.json()) as Personaje[];
      setPersonajes(datos);
    
  }

  useEffect(() => {
    cargarPersonajes();
  }, []);

  function mostrarDetalle(personaje: Personaje) {
    Alert.alert(
      personaje.name,
      `${personaje.description}\n\nAtributos:\n${personaje.atributos.join(
        '\n',
      )}`,
    );
  }

  return (
    <View
      style={styles.safe}
    >
      <FlatList
        data={personajes}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.contenido}
        ListHeaderComponent={
          <Text style={styles.titulo}>
            Personajes de Crash Bandicoot
          </Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.tarjeta}
            onPress={() => mostrarDetalle(item)}
          >
            <Image
              source={{ uri: item.image }}
              style={styles.imagen}
              resizeMode="contain"
            />

            <View style={styles.datos}>
              <Text style={styles.nombre}>{item.name}</Text>

              <Text
                style={styles.descripcion}
                numberOfLines={3}
              >
                {item.description}
              </Text>

              <Text style={styles.atributos}>
                {item.atributos.join(' • ')}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f4f7fb',
  },
  centrado: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
    padding: 25,
  },
  contenido: {
    padding: 20,
    paddingBottom: 40,
  },
  titulo: {
    fontSize: 23,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 18,
    color: '#1f2937',
  },
  tarjeta: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 10,
    marginBottom: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#d6dee8',
  },
  imagen: {
    width: 110,
    height: 125,
    backgroundColor: '#eef2f7',
  },
  datos: {
    flex: 1,
    justifyContent: 'center',
    padding: 12,
    gap: 5,
  },
  nombre: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1f5fa8',
  },
  descripcion: {
    fontSize: 13,
    color: '#374151',
  },
  atributos: {
    fontSize: 12,
    color: '#6b7280',
  },
  boton: {
    backgroundColor: '#1f5fa8',
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 8,
  },
  textoBoton: {
    color: '#ffffff',
    fontWeight: '700',
  },
});