import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonButton } from '@ionic/angular';
import { Evento } from '../../modelos/evento';
import { InfoEventoComponent } from '../info-evento/info-evento.component';

@Component({
  selector: 'app-tarjeta-evento',
  templateUrl: './tarjeta-evento.component.html',
  styleUrls: ['./tarjeta-evento.component.scss'],
  imports: [RouterLink, IonButton, InfoEventoComponent],
})
export class TarjetaEventoComponent {
  evento = input.required<Evento>();
  seccion = input('inicio');

  get acento(): string {
    return this.evento().estado === 'FINALIZADO' ? 'var(--app-gris)' : `var(--app-${this.evento().color})`;
  }
}
