import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';


import Informacion from '../components/Informacion';
import { supabase } from '../supabase/config';
import { Recordatorio } from '../types/Recordatorio';

export default function Screen2Consultar() {
  const [recordatorios, setRecordatorios] = useState<Recordatorio[]>([]);
  const [id, setId] = useState('');
  const [resultado, setResultado] = useState<Recordatorio | null>(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
  cargarRecordatorios();
}, []);

  async function cargarRecordatorios() {
      setCargando(true);
      const { data, error } = await supabase
        .from('recordatorios')
        .select('*')
        .order('id', { ascending: true });
      if (error) {
        Alert.alert('Error', error.message);
        return;
      }
      setRecordatorios((data ?? []) as Recordatorio[]);
      setCargando(false);
  }

  async function buscar() {
    const numero = Number(id);

    if (!Number.isInteger(numero) || numero <= 0) {
      Alert.alert('ID inválido', 'Ingrese un ID numérico.');
      return;
    }
      const { data, error } = await supabase
        .from('recordatorios')
        .select('*')
        .eq('id', numero)
        .maybeSingle();
      if (error) {
        Alert.alert('Error', error.message);
        return;
      }
      if (!data) {
        setResultado(null);
        Alert.alert(
          'Sin resultados',
          'No existe un recordatorio con ese ID.',
        );
        return;
      }

      setResultado(data as Recordatorio);
    
  
  }

  function mostrarDetalle(item: Recordatorio) {
    Alert.alert(
      item.titulo,
      `ID: ${item.id}
      Hora: ${item.hora}
      Categoría: ${item.categoria}
      Descripción: ${item.descripcion}`,
    );
  }

  if (cargando) {
    return (
      <View style={styles.cargando}>
        <ActivityIndicator size="large" />
        <Text style={styles.textoCargando}>Cargando registros...</Text>
      </View>
    );
  }

  return (
    <View
      style={styles.safe}
    >
      <FlatList
        data={recordatorios}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.contenido}
        renderItem={({ item }) => (
          <Informacion
            recordatorio={item}
            onPress={() => mostrarDetalle(item)}
          />
        )}
        ListHeaderComponent={
          <View>
            <Text style={styles.titulo}>
              Consultar recordatorios
            </Text>

            <View style={styles.fila}>
              <TextInput
                value={id}
                onChangeText={setId}
                placeholder="Ingresar ID"
                keyboardType="number-pad"
                style={styles.input}
              />

              <TouchableOpacity style={styles.boton} onPress={buscar}>
                <Text style={styles.textoBoton}>Leer</Text>
              </TouchableOpacity>
            </View>

            {resultado && (
              <View style={styles.detalle}>
                <Text style={styles.detalleTitulo}>
                  {resultado.titulo}
                </Text>
                <Text>ID: {resultado.id}</Text>
                <Text>Hora: {resultado.hora}</Text>
                <Text>Categoría: {resultado.categoria}</Text>
                <Text>Descripción: {resultado.descripcion}</Text>
              </View>
            )}

            <View style={styles.encabezadoLista}>
              <Text style={styles.subtitulo}>
                Lista de registros
              </Text>

              <TouchableOpacity onPress={cargarRecordatorios}>
                <Text style={styles.actualizar}>Actualizar</Text>
              </TouchableOpacity>
            </View>
          </View>
        }
        ListEmptyComponent={
          <Text style={styles.vacio}>
            No hay recordatorios registrados.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f4f7fb',
  },
  cargando: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoCargando: {
    marginTop: 10,
    color: '#6b7280',
  },
  contenido: {
    padding: 20,
    paddingBottom: 40,
  },
  titulo: {
    fontSize: 23,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 20,
    color: '#1f2937',
  },
  fila: {
    flexDirection: 'row',
    gap: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#b9c4d0',
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: '#ffffff',
  },
  boton: {
    backgroundColor: '#1f5fa8',
    borderRadius: 8,
    paddingHorizontal: 22,
    justifyContent: 'center',
  },
  textoBoton: {
    color: '#ffffff',
    fontWeight: '700',
  },
  detalle: {
    backgroundColor: '#eaf2fb',
    padding: 14,
    borderRadius: 8,
    marginTop: 16,
    gap: 5,
  },
  detalleTitulo: {
    fontWeight: '700',
    fontSize: 17,
    color: '#1f5fa8',
  },
  encabezadoLista: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 25,
    marginBottom: 12,
  },
  subtitulo: {
    fontSize: 19,
    fontWeight: '700',
    color: '#1f2937',
  },
  actualizar: {
    color: '#1f5fa8',
    fontWeight: '700',
  },
  vacio: {
    textAlign: 'center',
    color: '#6b7280',
    marginTop: 20,
  },
});