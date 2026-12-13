import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Actividad, FranjaHoraria, NuevaActividad } from '../../modelos/actividad.model';
import { TipoActividad } from '../../modelos/tipo-actividad.model';
import { Monitor } from '../../modelos/monitor.model';
import { ActividadService } from '../../servicios/actividad.service';
import { MonitorService } from '../../servicios/monitor.service';
import { CalendarioComponent } from '../../componentes/calendario/calendario';
import { SelectorFechaComponent } from '../../componentes/selector-fecha/selector-fecha';
import { TarjetaActividadComponent } from '../../componentes/tarjeta-actividad/tarjeta-actividad';
import {
  ModalActividadComponent,
  ResultadoFormularioActividad,
} from '../../componentes/modal-actividad/modal-actividad';

@Component({
  selector: 'app-pagina-actividades',
  standalone: true,
  imports: [
    CommonModule,
    CalendarioComponent,
    SelectorFechaComponent,
    TarjetaActividadComponent,
    ModalActividadComponent,
  ],
  templateUrl: './pagina-actividades.html',
  styleUrl: './pagina-actividades.css',
})
export class PaginaActividadesComponent implements OnInit {
  fechaSeleccionada: Date = new Date();
  tiposActividad: TipoActividad[] = [];
  monitores: Monitor[] = [];
  franjas: FranjaHoraria[] = [];

  mostrarModal = false;
  franjaSeleccionada: FranjaHoraria | null = null;

  private horarioFijo = [
    { horaInicio: '10:00', horaFin: '11:30' },
    { horaInicio: '13:30', horaFin: '15:00' },
    { horaInicio: '17:30', horaFin: '19:00' },
  ];

  constructor(
    private actividadServicio: ActividadService,
    private monitorServicio: MonitorService,
    private detectorCambios: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.inicializarFranjasVacias();
    this.cargarTiposActividad();
    this.cargarMonitores();
    this.cargarActividades();
  }

  inicializarFranjasVacias(): void {
    this.franjas = this.horarioFijo.map((item) => ({
      horaInicio: item.horaInicio,
      horaFin: item.horaFin,
      actividad: null,
    }));
  }

  cargarTiposActividad(): void {
    this.actividadServicio.obtenerTiposActividad().subscribe((tipos) => {
      this.tiposActividad = tipos;
      this.detectorCambios.detectChanges();
    });
  }

  cargarMonitores(): void {
    this.monitorServicio.obtenerMonitores().subscribe((monitores) => {
      this.monitores = monitores;
      this.detectorCambios.detectChanges();
    });
  }

  cargarActividades(): void {
    const parametroFecha = this.formatearFechaApi(this.fechaSeleccionada);
    this.actividadServicio.obtenerActividades(parametroFecha).subscribe((actividades) => {
      this.franjas = this.horarioFijo.map((item) => {
        const encontrada = actividades.find((act) =>
          act.date_start.includes(`T${item.horaInicio}`)
        );
        return {
          horaInicio: item.horaInicio,
          horaFin: item.horaFin,
          actividad: encontrada || null,
        };
      });
      this.detectorCambios.detectChanges();
    });
  }

  alSeleccionarFecha(fecha: Date): void {
    this.fechaSeleccionada = fecha;
    this.cargarActividades();
  }

  alDiaAnterior(): void {
    const anterior = new Date(this.fechaSeleccionada);
    anterior.setDate(anterior.getDate() - 1);
    this.fechaSeleccionada = anterior;
    this.cargarActividades();
  }

  alDiaSiguiente(): void {
    const siguiente = new Date(this.fechaSeleccionada);
    siguiente.setDate(siguiente.getDate() + 1);
    this.fechaSeleccionada = siguiente;
    this.cargarActividades();
  }

  abrirModal(franja: FranjaHoraria): void {
    this.franjaSeleccionada = franja;
    this.cargarMonitores();
    this.mostrarModal = true;
  }

  cerrarModal(): void {
    this.mostrarModal = false;
    this.franjaSeleccionada = null;
  }

  alGuardarActividad(resultado: ResultadoFormularioActividad): void {
    if (!this.franjaSeleccionada) return;

    const fechaIso = this.formatearFechaIso(this.fechaSeleccionada);
    const datos: NuevaActividad = {
      activity_type_id: resultado.activity_type_id,
      monitors_id: resultado.monitors_id,
      date_start: `${fechaIso}T${this.franjaSeleccionada.horaInicio}:00`,
      date_end: `${fechaIso}T${this.franjaSeleccionada.horaFin}:00`,
    };

    if (this.franjaSeleccionada.actividad) {
      this.actividadServicio
        .actualizarActividad(this.franjaSeleccionada.actividad.id, datos)
        .subscribe({
          next: () => {
            this.cerrarModal();
            this.cargarActividades();
          },
          error: (err) => {
            alert(err.error?.description || 'Error al editar la actividad');
          },
        });
    } else {
      this.actividadServicio.crearActividad(datos).subscribe({
        next: () => {
          this.cerrarModal();
          this.cargarActividades();
        },
        error: (err) => {
          alert(err.error?.description || 'Error al crear la actividad');
        },
      });
    }
  }

  alEliminarActividad(actividad: Actividad): void {
    this.actividadServicio.eliminarActividad(actividad.id).subscribe({
      next: () => {
        this.cargarActividades();
      },
      error: (err) => {
        alert(err.error?.description || 'Error al borrar la actividad');
      },
    });
  }

  private formatearFechaApi(fecha: Date): string {
    const dia = String(fecha.getDate()).padStart(2, '0');
    const mes = String(fecha.getMonth() + 1).padStart(2, '0');
    const anio = fecha.getFullYear();
    return `${dia}-${mes}-${anio}`;
  }

  private formatearFechaIso(fecha: Date): string {
    const dia = String(fecha.getDate()).padStart(2, '0');
    const mes = String(fecha.getMonth() + 1).padStart(2, '0');
    const anio = fecha.getFullYear();
    return `${anio}-${mes}-${dia}`;
  }
}
