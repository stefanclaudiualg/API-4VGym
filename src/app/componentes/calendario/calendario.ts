import { Component, EventEmitter, Input, OnChanges, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

interface DiaCalendario {
  fecha: Date;
  dia: number;
  mesActual: boolean;
}

@Component({
  selector: 'app-calendario',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './calendario.html',
  styleUrl: './calendario.css',
})
export class CalendarioComponent implements OnInit, OnChanges {
  @Input() fechaSeleccionada: Date = new Date();
  @Output() fechaConfirmada = new EventEmitter<Date>();

  anioVista = 2023;
  mesVista = 11;
  fechaTemporal: Date = new Date();
  dias: DiaCalendario[] = [];

  diasSemana = ['D', 'L', 'M', 'X', 'J', 'V', 'S'];
  nombresMeses = [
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

  ngOnInit(): void {
    this.sincronizarDesdeEntrada();
  }

  ngOnChanges(): void {
    this.sincronizarDesdeEntrada();
  }

  sincronizarDesdeEntrada(): void {
    this.fechaTemporal = new Date(
      this.fechaSeleccionada.getFullYear(),
      this.fechaSeleccionada.getMonth(),
      this.fechaSeleccionada.getDate()
    );
    this.anioVista = this.fechaTemporal.getFullYear();
    this.mesVista = this.fechaTemporal.getMonth();
    this.construirCalendario();
  }

  construirCalendario(): void {
    this.dias = [];
    const primerDiaMes = new Date(this.anioVista, this.mesVista, 1);
    const diaSemanaInicio = primerDiaMes.getDay();
    const diasEnMes = new Date(this.anioVista, this.mesVista + 1, 0).getDate();
    const diasMesAnterior = new Date(this.anioVista, this.mesVista, 0).getDate();

    for (let i = diaSemanaInicio - 1; i >= 0; i--) {
      const numeroDia = diasMesAnterior - i;
      this.dias.push({
        fecha: new Date(this.anioVista, this.mesVista - 1, numeroDia),
        dia: numeroDia,
        mesActual: false,
      });
    }

    for (let d = 1; d <= diasEnMes; d++) {
      this.dias.push({
        fecha: new Date(this.anioVista, this.mesVista, d),
        dia: d,
        mesActual: true,
      });
    }

    const totalCeldas = this.dias.length <= 35 ? 35 : 42;
    let diaSiguiente = 1;
    while (this.dias.length < totalCeldas) {
      this.dias.push({
        fecha: new Date(this.anioVista, this.mesVista + 1, diaSiguiente),
        dia: diaSiguiente,
        mesActual: false,
      });
      diaSiguiente++;
    }
  }

  mesAnterior(): void {
    if (this.mesVista === 0) {
      this.mesVista = 11;
      this.anioVista--;
    } else {
      this.mesVista--;
    }
    this.construirCalendario();
  }

  mesSiguiente(): void {
    if (this.mesVista === 11) {
      this.mesVista = 0;
      this.anioVista++;
    } else {
      this.mesVista++;
    }
    this.construirCalendario();
  }

  seleccionarDia(dia: DiaCalendario): void {
    this.fechaTemporal = new Date(
      dia.fecha.getFullYear(),
      dia.fecha.getMonth(),
      dia.fecha.getDate()
    );
    if (!dia.mesActual) {
      this.anioVista = this.fechaTemporal.getFullYear();
      this.mesVista = this.fechaTemporal.getMonth();
      this.construirCalendario();
    }
  }

  estaSeleccionado(dia: DiaCalendario): boolean {
    return (
      dia.fecha.getFullYear() === this.fechaTemporal.getFullYear() &&
      dia.fecha.getMonth() === this.fechaTemporal.getMonth() &&
      dia.fecha.getDate() === this.fechaTemporal.getDate()
    );
  }

  alCancelar(): void {
    this.sincronizarDesdeEntrada();
  }

  alAplicar(): void {
    this.fechaConfirmada.emit(
      new Date(
        this.fechaTemporal.getFullYear(),
        this.fechaTemporal.getMonth(),
        this.fechaTemporal.getDate()
      )
    );
  }
}
