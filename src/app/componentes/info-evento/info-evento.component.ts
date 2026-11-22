import { Component, input } from '@angular/core';
import { IonIcon } from '@ionic/angular';
import { Evento } from '../../modelos/evento';

@Component({
  selector: 'app-info-evento',
  templateUrl: './info-evento.component.html',
  styleUrls: ['./info-evento.component.scss'],
  imports: [IonIcon],
})
export class InfoEventoComponent {
  evento = input.required<Evento>();
  enLinea = input(false);
}
