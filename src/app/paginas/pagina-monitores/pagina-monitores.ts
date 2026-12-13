import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Monitor } from '../../modelos/monitor.model';
import { MonitorService } from '../../servicios/monitor.service';
import { TarjetaMonitorComponent } from '../../componentes/tarjeta-monitor/tarjeta-monitor';
import { ModalMonitorComponent } from '../../componentes/modal-monitor/modal-monitor';

@Component({
  selector: 'app-pagina-monitores',
  standalone: true,
  imports: [CommonModule, FormsModule, TarjetaMonitorComponent, ModalMonitorComponent],
  templateUrl: './pagina-monitores.html',
  styleUrl: './pagina-monitores.css',
})
export class PaginaMonitoresComponent implements OnInit {
  monitores: Monitor[] = [];
  textoBusqueda = '';
  indiceCarrusel = 0;

  mostrarModal = false;
  monitorEnEdicion: Monitor | null = null;
  mensajeError = '';

  constructor(
    private monitorServicio: MonitorService,
    private detectorCambios: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cargarMonitores();
  }

  cargarMonitores(): void {
    this.monitorServicio.obtenerMonitores().subscribe((datos) => {
      this.monitores = datos;
      this.ajustarIndiceCarrusel();
      this.detectorCambios.detectChanges();
    });
  }

  get monitoresFiltrados(): Monitor[] {
    const consulta = this.textoBusqueda.trim().toLowerCase();
    if (!consulta) {
      return this.monitores;
    }
    return this.monitores.filter((m) => m.name.toLowerCase().includes(consulta));
  }

  get monitoresVisibles(): Monitor[] {
    return this.monitoresFiltrados.slice(this.indiceCarrusel, this.indiceCarrusel + 3);
  }

  alCambiarBusqueda(): void {
    this.indiceCarrusel = 0;
    this.mensajeError = '';
  }

  diapositivaAnterior(): void {
    if (this.indiceCarrusel > 0) {
      this.indiceCarrusel--;
    }
  }

  diapositivaSiguiente(): void {
    if (this.indiceCarrusel + 3 < this.monitoresFiltrados.length) {
      this.indiceCarrusel++;
    }
  }

  ajustarIndiceCarrusel(): void {
    const inicioMaximo = Math.max(0, this.monitoresFiltrados.length - 3);
    if (this.indiceCarrusel > inicioMaximo) {
      this.indiceCarrusel = inicioMaximo;
    }
  }

  abrirModalCrear(): void {
    this.mensajeError = '';
    this.monitorEnEdicion = null;
    this.mostrarModal = true;
  }

  abrirModalEditar(monitor: Monitor): void {
    this.mensajeError = '';
    this.monitorEnEdicion = monitor;
    this.mostrarModal = true;
  }

  cerrarModal(): void {
    this.mostrarModal = false;
    this.monitorEnEdicion = null;
  }

  alGuardarMonitor(monitor: Monitor): void {
    if (monitor.id) {
      this.monitorServicio.actualizarMonitor(monitor.id, monitor).subscribe({
        next: () => {
          this.cerrarModal();
          this.cargarMonitores();
        },
        error: (err) => {
          this.mensajeError = err.error?.description || 'Error al actualizar el monitor';
          this.detectorCambios.detectChanges();
        },
      });
    } else {
      this.monitorServicio.crearMonitor(monitor).subscribe({
        next: () => {
          this.cerrarModal();
          this.cargarMonitores();
        },
        error: (err) => {
          this.mensajeError = err.error?.description || 'Error al crear el monitor';
          this.detectorCambios.detectChanges();
        },
      });
    }
  }

  alEliminarMonitor(monitor: Monitor): void {
    if (!monitor.id) return;
    this.mensajeError = '';

    this.monitorServicio.eliminarMonitor(monitor.id).subscribe({
      next: () => {
        this.cargarMonitores();
      },
      error: (err) => {
        this.mensajeError =
          err.error?.description ||
          'No se puede borrar el monitor porque tiene actividades asignadas';
        this.detectorCambios.detectChanges();
      },
    });
  }
}
