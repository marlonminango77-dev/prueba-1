import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CampoTexto from '../components/CampoTexto';
import { supabase } from '../supabase/config';

export default function Screen3EditarEliminar() {
  const [idEditar, setIdEditar] = useState('');
  const [titulo, setTitulo] = useState('');
  const [hora, setHora] = useState('');
  const [categoria, setCategoria] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [idEliminar, setIdEliminar] = useState('');
  const [procesando, setProcesando] = useState(false);

  function limpiarEdicion() {
    setIdEditar('');
    setTitulo('');
    setHora('');
    setCategoria('');
    setDescripcion('');
  }

  async function cargarRegistro() {
    const numero = Number(idEditar);

    if (!Number.isInteger(numero) || numero <= 0) {
      Alert.alert('ID inválido', 'Ingrese un ID numérico.');
      return;
    }

    
      setProcesando(true);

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
        Alert.alert(
          'Sin resultados',
          'No existe un registro con ese ID.',
        );
        return;
      }

      setTitulo(data.titulo);
      setHora(data.hora);
      setCategoria(data.categoria);
      setDescripcion(data.descripcion);
  }

  async function guardarEdicion() {
    const numero = Number(idEditar);

    if (
      !Number.isInteger(numero) ||
      numero <= 0 ||
      !titulo.trim() ||
      !hora.trim() ||
      !categoria.trim() ||
      !descripcion.trim()
    ) {
      Alert.alert(
        'Datos incompletos',
        'Busque un registro y complete todos los campos.',
      );
      return;
    }
      setProcesando(true);

      const { data, error } = await supabase
        .from('recordatorios')
        .update({
          titulo: titulo.trim(),
          hora: hora.trim(),
          categoria: categoria.trim(),
          descripcion: descripcion.trim(),
        })
        .eq('id', numero)
        .select('id')
        .maybeSingle();

      if (error) {
        Alert.alert('Error', error.message);
        return;
      }

      if (!data) {
        Alert.alert(
          'Sin resultados',
          'No existe un registro con ese ID.',
        );
        return;
      }

      Alert.alert(
        'Registro editado',
        'El recordatorio se ha editado correctamente.',
      );

      limpiarEdicion();
  }

  function confirmarEliminacion() {
    const numero = Number(idEliminar);

    if (!Number.isInteger(numero) || numero <= 0) {
      Alert.alert('ID inválido', 'Ingrese un ID numérico.');
      return;
    }

    Alert.alert(
      'Confirmar eliminación',
      `¿Desea eliminar el registro con ID ${numero}?`,
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => eliminarRegistro(numero),
        },
      ],
    );
  }

  async function eliminarRegistro(numero: number) {
    try {
      setProcesando(true);

      const { data, error } = await supabase
        .from('recordatorios')
        .delete()
        .eq('id', numero)
        .select('id')
        .maybeSingle();

      if (error) {
        Alert.alert('Error', error.message);
        return;
      }

      if (!data) {
        Alert.alert(
          'Sin resultados',
          'No existe un registro con ese ID.',
        );
        return;
      }

      Alert.alert(
        'Registro eliminado',
        'El recordatorio fue eliminado.',
      );

      setIdEliminar('');

      if (Number(idEditar) === numero) {
        limpiarEdicion();
      }
    } catch (error) {
      console.log(error);
      Alert.alert('Error', 'No se pudo eliminar el registro.');
    } finally {
      setProcesando(false);
    }
  }

  return (
    <View
      style={styles.safe}
      
    >
        <ScrollView
          contentContainerStyle={styles.contenido}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.titulo}>Editar</Text>

          <View style={styles.fila}>
            <TextInput
              value={idEditar}
              onChangeText={setIdEditar}
              placeholder="Ingresar ID"
              keyboardType="number-pad"
              style={styles.inputId}
            />

            <TouchableOpacity
              style={styles.botonBuscar}
              onPress={cargarRegistro}
              disabled={procesando}
            >
              <Text style={styles.textoBoton}>
                {procesando ? 'Cargando...' : 'Buscar'}
              </Text>
            </TouchableOpacity>
          </View>

          <CampoTexto
            etiqueta="Título"
            valor={titulo}
            cambiar={setTitulo}
          />

          <CampoTexto
            etiqueta="Hora"
            valor={hora}
            cambiar={setHora}
          />

          <CampoTexto
            etiqueta="Categoría"
            valor={categoria}
            cambiar={setCategoria}
          />

          <CampoTexto
            etiqueta="Descripción"
            valor={descripcion}
            cambiar={setDescripcion}
            multiline
          />

          <TouchableOpacity
            style={styles.botonEditar}
            onPress={guardarEdicion}
            disabled={procesando}
          >
            <Text style={styles.textoBoton}>Editar registro</Text>
          </TouchableOpacity>

          <View style={styles.separador} />

          <Text style={styles.titulo}>Eliminar</Text>

          <View style={styles.fila}>
            <TextInput
              value={idEliminar}
              onChangeText={setIdEliminar}
              placeholder="Ingresar ID"
              keyboardType="number-pad"
              style={styles.inputId}
            />

            <TouchableOpacity
              style={styles.botonEliminar}
              onPress={confirmarEliminacion}
              disabled={procesando}
            >
              <Text style={styles.textoBoton}>Eliminar</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f4f7fb',
  },
  contenido: {
    padding: 20,
    paddingBottom: 45,
  },
  titulo: {
    fontSize: 23,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 18,
    color: '#1f2937',
  },
  fila: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 18,
  },
  inputId: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#b9c4d0',
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: '#ffffff',
  },
  botonBuscar: {
    backgroundColor: '#1f5fa8',
    paddingHorizontal: 20,
    justifyContent: 'center',
    borderRadius: 8,
  },
  botonEditar: {
    backgroundColor: '#238636',
    padding: 14,
    alignItems: 'center',
    borderRadius: 8,
  },
  botonEliminar: {
    backgroundColor: '#c62828',
    paddingHorizontal: 20,
    justifyContent: 'center',
    borderRadius: 8,
  },
  textoBoton: {
    color: '#ffffff',
    fontWeight: '700',
  },
  separador: {
    borderTopWidth: 1,
    borderColor: '#cbd5e1',
    marginVertical: 28,
  },
});