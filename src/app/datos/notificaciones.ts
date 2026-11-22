import { Notificacion } from '../modelos/notificacion';

export const NOTIFICACIONES: Notificacion[] = [
  {
    id: 1,
    tipo: 'CAMBIO',
    texto: 'Cambio de hora para el evento:',
    evento: 'Ceremonia de Graduación 2026',
    idEvento: 1,
  },
  {
    id: 2,
    tipo: 'RECORDATORIO',
    texto: 'Recordatorio para el evento:',
    evento: 'Charla sobre el medioambiente',
    detalle: 'dará comienzo el 15 de noviembre.',
    idEvento: 2,
  },
  {
    id: 3,
    tipo: 'RECORDATORIO',
    texto: 'Recordatorio para el evento:',
    evento: 'Taller Creativo de Verano',
    detalle: 'dará comienzo el 15 de julio.',
    idEvento: 3,
  },
  {
    id: 4,
    tipo: 'CANCELACION',
    texto: 'Se ha cancelado el evento:',
    evento: 'Evento Hackathon',
  },
];
