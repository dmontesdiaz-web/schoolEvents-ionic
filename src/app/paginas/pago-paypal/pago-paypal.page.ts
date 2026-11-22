import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonButton, IonIcon } from '@ionic/angular';
import { TituloSeccionComponent } from '../../componentes/titulo-seccion/titulo-seccion.component';

@Component({
  selector: 'app-pago-paypal',
  templateUrl: './pago-paypal.page.html',
  styleUrls: ['./pago-paypal.page.scss'],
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
export class PagoPaypalPage {
  id = input<string>();
}
