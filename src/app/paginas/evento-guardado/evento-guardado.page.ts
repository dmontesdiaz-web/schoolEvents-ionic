import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonButton, IonIcon } from '@ionic/angular';
import { PantallaExitoComponent } from '../../componentes/pantalla-exito/pantalla-exito.component';

@Component({
  selector: 'app-evento-guardado',
  templateUrl: './evento-guardado.page.html',
  imports: [
    RouterLink,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonContent,
    IonButton,
    IonIcon,
    PantallaExitoComponent,
  ],
})
export class EventoGuardadoPage {}
