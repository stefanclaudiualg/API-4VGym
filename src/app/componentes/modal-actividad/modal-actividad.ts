import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipoActividad } from '../../modelos/tipo-actividad.model';
import { Monitor } from '../../modelos/monitor.model';
import { FranjaHoraria } from '../../modelos/actividad.model';

export interface ResultadoFormularioActividad {
  activity_type_id: number;
  monitors_id: number[];
}

@Component({
  selector: 'app-modal-actividad',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './modal-actividad.html',
  styleUrl: './modal-actividad.css',
})
export class ModalActividadComponent implements OnInit {
  @Input() franja!: FranjaHoraria;
  @Input() tiposActividad: TipoActividad[] = [];
  @Input() monitores: Monitor[] = [];
  @Output() guardar = new EventEmitter<ResultadoFormularioActividad>();
  @Output() cancelar = new EventEmitter<void>();

  idTipoSeleccionado = 0;
  idsMonitoresSeleccionados: number[] = [];
  mensajeError = '';

  ngOnInit(): void {
    if (this.franja && this.franja.actividad) {
      this.idTipoSeleccionado = this.franja.actividad.activity_type.id;
      const cantidad = this.franja.actividad.activity_type['number-monitors'];
      this.idsMonitoresSeleccionados = [];
      for (let i = 0; i < cantidad; i++) {
        const monitor = this.franja.actividad.monitors[i];
        this.idsMonitoresSeleccionados.push(monitor && monitor.id ? monitor.id : 0);
      }
    } else {
      this.idTipoSeleccionado = 0;
      this.idsMonitoresSeleccionados = [];
    }
  }

  alCambiarTipo(): void {
    this.mensajeError = '';
    const tipo = this.tiposActividad.find((t) => t.id === Number(this.idTipoSeleccionado));
    if (!tipo) {
      this.idsMonitoresSeleccionados = [];
      return;
    }

    const necesarios = tipo['number-monitors'];
    const actualizados: number[] = [];
    for (let i = 0; i < necesarios; i++) {
      actualizados.push(this.idsMonitoresSeleccionados[i] || 0);
    }
    this.idsMonitoresSeleccionados = actualizados;
  }

  alCambiarMonitor(indice: number, valor: string): void {
    this.idsMonitoresSeleccionados[indice] = Number(valor);
    this.mensajeError = '';
  }

  rastrearPorIndice(indice: number): number {
    return indice;
  }

  alAceptar(): void {
    const idTipo = Number(this.idTipoSeleccionado);
    if (!idTipo) {
      this.mensajeError = 'Selecciona un tipo de actividad';
      return;
    }

    const idsMonitores = this.idsMonitoresSeleccionados.map((id) => Number(id));
    if (idsMonitores.some((id) => !id)) {
      this.mensajeError = 'Selecciona todos los monitores necesarios';
      return;
    }

    const idsUnicos = new Set(idsMonitores);
    if (idsUnicos.size !== idsMonitores.length) {
      this.mensajeError = 'No se puede repetir el mismo monitor';
      return;
    }

    this.guardar.emit({
      activity_type_id: idTipo,
      monitors_id: idsMonitores,
    });
  }
}
