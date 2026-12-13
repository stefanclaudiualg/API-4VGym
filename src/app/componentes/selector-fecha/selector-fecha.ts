import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-selector-fecha',
  standalone: true,
  templateUrl: './selector-fecha.html',
  styleUrl: './selector-fecha.css',
})
export class SelectorFechaComponent {
  @Input() fecha: Date = new Date();
  @Output() diaAnterior = new EventEmitter<void>();
  @Output() diaSiguiente = new EventEmitter<void>();

  private nombresMeses = [
    'Enero',
    'Febrero',
    'Marzo',
    'Abril',
    'Mayo',
    'Junio',
    'Julio',
    'Agosto',
    'Septiembre',
    'Octubre',
    'Noviembre',
    'Diciembre',
  ];

  get fechaFormateada(): string {
    const dia = this.fecha.getDate();
    const mes = this.nombresMeses[this.fecha.getMonth()];
    const anio = this.fecha.getFullYear();
    return `${dia} ${mes} ${anio}`;
  }
}
