import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonContent,
  IonButton,
  IonLabel,
  IonInput,
} from '@ionic/angular';
import { TituloSeccionComponent } from '../../componentes/titulo-seccion/titulo-seccion.component';

@Component({
  selector: 'app-pago-bizum',
  templateUrl: './pago-bizum.page.html',
  styleUrls: ['./pago-bizum.page.scss'],
  imports: [
    RouterLink,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonContent,
    IonButton,
    IonLabel,
    IonInput,
    TituloSeccionComponent,
  ],
})
export class PagoBizumPage {
  id = input<string>();
}
