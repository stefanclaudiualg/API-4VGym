import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Actividad, NuevaActividad } from '../modelos/actividad.model';
import { TipoActividad } from '../modelos/tipo-actividad.model';

@Injectable({
  providedIn: 'root',
})
export class ActividadService {
  private urlApi = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  obtenerTiposActividad(): Observable<TipoActividad[]> {
    return this.http.get<TipoActividad[]>(`${this.urlApi}/activity-types`);
  }

  obtenerActividades(fecha?: string): Observable<Actividad[]> {
    if (fecha) {
      return this.http.get<Actividad[]>(`${this.urlApi}/activities?date=${fecha}`);
    }
    return this.http.get<Actividad[]>(`${this.urlApi}/activities`);
  }

  crearActividad(actividad: NuevaActividad): Observable<Actividad> {
    return this.http.post<Actividad>(`${this.urlApi}/activities`, actividad);
  }

  actualizarActividad(id: number, actividad: NuevaActividad): Observable<Actividad> {
    return this.http.put<Actividad>(`${this.urlApi}/activities/${id}`, actividad);
  }

  eliminarActividad(id: number): Observable<any> {
    return this.http.delete(`${this.urlApi}/activities/${id}`);
  }
}
