import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Monitor } from '../modelos/monitor.model';

@Injectable({
  providedIn: 'root',
})
export class MonitorService {
  private urlApi = 'http://localhost:3000/monitors';

  constructor(private http: HttpClient) {}

  obtenerMonitores(): Observable<Monitor[]> {
    return this.http.get<Monitor[]>(this.urlApi);
  }

  crearMonitor(monitor: Monitor): Observable<Monitor> {
    return this.http.post<Monitor>(this.urlApi, monitor);
  }

  actualizarMonitor(id: number, monitor: Monitor): Observable<Monitor> {
    return this.http.put<Monitor>(`${this.urlApi}/${id}`, monitor);
  }

  eliminarMonitor(id: number): Observable<any> {
    return this.http.delete(`${this.urlApi}/${id}`);
  }
}
