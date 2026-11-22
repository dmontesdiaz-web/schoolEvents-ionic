import { Component, input } from '@angular/core';
import { IonIcon } from '@ionic/angular';
import { Evento } from '../../modelos/evento';

@Component({
  selector: 'app-tarjeta-compacta',
  templateUrl: './tarjeta-compacta.component.html',
  styleUrls: ['./tarjeta-compacta.component.scss'],
  imports: [IonIcon],
})
export class TarjetaCompactaComponent {
  evento = input.required<Evento>();
}
