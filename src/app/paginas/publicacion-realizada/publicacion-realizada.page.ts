import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonButton } from '@ionic/angular';
import { PantallaExitoComponent } from '../../componentes/pantalla-exito/pantalla-exito.component';

@Component({
  selector: 'app-publicacion-realizada',
  templateUrl: './publicacion-realizada.page.html',
  imports: [
    RouterLink,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonContent,
    IonButton,
    PantallaExitoComponent,
  ],
})
export class PublicacionRealizadaPage {
  id = input<string>();
}
