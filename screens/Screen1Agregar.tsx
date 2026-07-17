import { useState } from 'react';
import {Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View,} from 'react-native';
import CampoTexto from '../components/CampoTexto';
import { supabase } from '../supabase/config';

export default function Screen1Agregar() {
  const [titulo, setTitulo] = useState('');
  const [hora, setHora] = useState('');
  const [categoria, setCategoria] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [guardando, setGuardando] = useState(false);

  function limpiar() {
    setTitulo('');
    setHora('');
    setCategoria('');
    setDescripcion('');
  }

  async function registrar() {
    if (
      !titulo.trim() ||
      !hora.trim() ||
      !categoria.trim() ||
      !descripcion.trim()
    ) {
      Alert.alert(
        'Campos incompletos',
        'Complete los cuatro campos.',
      );
      return;
    }

      setGuardando(true);

      const { data, error } = await supabase
        .from('recordatorios')
        .insert({
          titulo: titulo.trim(),
          hora: hora.trim(),
          categoria: categoria.trim(),
          descripcion: descripcion.trim(),
        })
        .select('id')
        .single();

      if (error) {
        Alert.alert('Error', error.message);
        return;
      }

      Alert.alert(
        'Registro exitoso',
        `El recordatorio se agregó con el ID ${data.id}.`,
      );

      limpiar();
  }

  return (
    <View
      style={styles.safe}
    >
        <ScrollView
          contentContainerStyle={styles.contenido}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.titulo}>Nuevo recordatorio</Text>

          <CampoTexto
            etiqueta="Título"
            valor={titulo}
            cambiar={setTitulo}
            placeholder="Ej. Realizar tarea"
          />

          <CampoTexto
            etiqueta="Hora"
            valor={hora}
            cambiar={setHora}
            placeholder="Ej. 18:30"
          />

          <CampoTexto
            etiqueta="Categoría"
            valor={categoria}
            cambiar={setCategoria}
            placeholder="Ej. Estudios"
          />

          <CampoTexto
            etiqueta="Descripción"
            valor={descripcion}
            cambiar={setDescripcion}
            placeholder="Detalle del recordatorio"
            multiline
          />

          <TouchableOpacity
            style={[
              styles.boton,
              guardando && styles.botonDeshabilitado,
            ]}
            onPress={registrar}
          >
            <Text style={styles.textoBoton}>
              {guardando ? 'Guardando...' : 'Registrar'}
            </Text>
          </TouchableOpacity>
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
    paddingBottom: 40,
  },
  titulo: {
    fontSize: 23,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 22,
    textAlign: 'center',
  },
  boton: {
    backgroundColor: '#1f5fa8',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 4,
  },
  botonDeshabilitado: {
    opacity: 0.6,
  },
  textoBoton: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 16,
  },
});