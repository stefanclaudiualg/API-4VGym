import { TipoActividad } from './tipo-actividad.model';
import { Monitor } from './monitor.model';

export interface Actividad {
  id: number;
  activity_type: TipoActividad;
  monitors: Monitor[];
  date_start: string;
  date_end: string;
}

export interface NuevaActividad {
  id?: number;
  activity_type_id: number;
  monitors_id: number[];
  date_start: string;
  date_end: string;
}

export interface FranjaHoraria {
  horaInicio: string;
  horaFin: string;
  actividad: Actividad | null;
}
