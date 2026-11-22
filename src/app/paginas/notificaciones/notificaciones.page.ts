import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonIcon, IonList, IonItem, IonLabel } from '@ionic/angular';
import { NOTIFICACIONES } from '../../datos/notificaciones';
import { TituloSeccionComponent } from '../../componentes/titulo-seccion/titulo-seccion.component';
import { SinEventosComponent } from '../../componentes/sin-eventos/sin-eventos.component';

@Component({
  selector: 'app-notificaciones',
  templateUrl: './notificaciones.page.html',
  styleUrls: ['./notificaciones.page.scss'],
  imports: [RouterLink, IonContent, IonIcon, IonList, IonItem, IonLabel, TituloSeccionComponent, SinEventosComponent],
})
export class NotificacionesPage {
  readonly notificaciones = NOTIFICACIONES;

  get titulo(): string {
    const total = this.notificaciones.length;
    return total === 1 ? '1 Notificación' : `${total} Notificaciones`;
  }
}
