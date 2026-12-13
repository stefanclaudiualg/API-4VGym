import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Monitor } from '../../modelos/monitor.model';

@Component({
  selector: 'app-modal-monitor',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './modal-monitor.html',
  styleUrl: './modal-monitor.css',
})
export class ModalMonitorComponent implements OnInit {
  @Input() monitor: Monitor | null = null;
  @Output() guardar = new EventEmitter<Monitor>();
  @Output() cancelar = new EventEmitter<void>();

  nombre = '';
  correo = '';
  telefono = '';
  mensajeError = '';

  ngOnInit(): void {
    if (this.monitor) {
      this.nombre = this.monitor.name;
      this.correo = this.monitor.email;
      this.telefono = this.monitor.phone;
    }
  }

  alAceptar(): void {
    if (!this.nombre.trim()) {
      this.mensajeError = 'El nombre es obligatorio';
      return;
    }

    this.guardar.emit({
      id: this.monitor?.id,
      name: this.nombre.trim(),
      email: this.correo.trim(),
      phone: this.telefono.trim(),
      photo: this.monitor?.photo || '',
    });
  }
}
