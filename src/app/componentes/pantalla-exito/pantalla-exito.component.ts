import { Component, input } from '@angular/core';
import { IonIcon } from '@ionic/angular';

@Component({
  selector: 'app-pantalla-exito',
  templateUrl: './pantalla-exito.component.html',
  styleUrls: ['./pantalla-exito.component.scss'],
  imports: [IonIcon],
})
export class PantallaExitoComponent {
  titulo = input.required<string>();
}
