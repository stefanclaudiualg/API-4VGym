import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Actividad, FranjaHoraria } from '../../modelos/actividad.model';

@Component({
  selector: 'app-tarjeta-actividad',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tarjeta-actividad.html',
  styleUrl: './tarjeta-actividad.css',
})
export class TarjetaActividadComponent {
  @Input() franja!: FranjaHoraria;
  @Output() agregar = new EventEmitter<FranjaHoraria>();
  @Output() editar = new EventEmitter<FranjaHoraria>();
  @Output() eliminar = new EventEmitter<Actividad>();

  obtenerIconoActividad(nombreTipo: string): string {
    const nombre = nombreTipo.toLowerCase();
    if (nombre.includes('spin')) {
      return 'iconos/spinning.png';
    }
    return 'iconos/bodypump.png';
  }
}
