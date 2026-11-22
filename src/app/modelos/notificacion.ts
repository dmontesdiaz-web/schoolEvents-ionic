export type TipoNotificacion = 'CAMBIO' | 'RECORDATORIO' | 'CANCELACION';

export interface Notificacion {
  id: number;
  tipo: TipoNotificacion;
  texto: string;
  evento: string;
  detalle?: string;
  idEvento?: number;
}
