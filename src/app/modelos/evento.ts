export type EstadoEvento = 'BORRADOR' | 'PUBLICADO' | 'FINALIZADO' | 'CANCELADO';
export type ColorEvento = 'magenta' | 'verde' | 'naranja' | 'azul';

export interface Evento {
  id: number;
  titulo: string;
  emoji: string;
  resumen: string;
  descripcion: string[];
  fecha: string;
  fechaTexto: string;
  hora: string;
  lugar: string;
  publicadoPor: string;
  foto: string;
  color: ColorEvento;
  estado: EstadoEvento;
  requisitos: string[];
  precio: number;
  galeria: string[];
  guardado: boolean;
  inscrito: boolean;
}
