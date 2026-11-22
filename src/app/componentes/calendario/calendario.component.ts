import { Component, input } from '@angular/core';
import { IonDatetime } from '@ionic/angular';
import { Evento } from '../../modelos/evento';

@Component({
  selector: 'app-calendario',
  templateUrl: './calendario.component.html',
  styleUrls: ['./calendario.component.scss'],
  imports: [IonDatetime],
})
export class CalendarioComponent {
  eventos = input.required<Evento[]>();

  get fechas(): string[] {
    return this.eventos()
      .map((e) => e.fecha)
      .sort((a, b) => b.localeCompare(a));
  }
}
