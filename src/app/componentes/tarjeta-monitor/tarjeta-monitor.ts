import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Monitor } from '../../modelos/monitor.model';

@Component({
  selector: 'app-tarjeta-monitor',
  standalone: true,
  templateUrl: './tarjeta-monitor.html',
  styleUrl: './tarjeta-monitor.css',
})
export class TarjetaMonitorComponent {
  @Input() monitor!: Monitor;
  @Output() editar = new EventEmitter<Monitor>();
  @Output() eliminar = new EventEmitter<Monitor>();
}
