import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonButton, IonIcon } from '@ionic/angular';
import { TituloSeccionComponent } from '../../componentes/titulo-seccion/titulo-seccion.component';

@Component({
  selector: 'app-adjuntar-fotos',
  templateUrl: './adjuntar-fotos.page.html',
  styleUrls: ['./adjuntar-fotos.page.scss'],
  imports: [
    RouterLink,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonContent,
    IonButton,
    IonIcon,
    TituloSeccionComponent,
  ],
})
export class AdjuntarFotosPage {
  id = input<string>();
  readonly huecos = [1, 2, 3, 4, 5, 6, 7, 8, 9];
}
