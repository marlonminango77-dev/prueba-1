export interface Recordatorio {
  id: number;
  titulo: string;
  hora: string;
  categoria: string;
  descripcion: string;
}

export type RecordatorioNuevo = Omit<Recordatorio, 'id'>;
