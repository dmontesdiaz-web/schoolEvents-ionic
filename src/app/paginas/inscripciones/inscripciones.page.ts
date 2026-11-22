import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonButton } from '@ionic/angular';
import { EVENTOS } from '../../datos/eventos';
import { Evento } from '../../modelos/evento';
import { TituloSeccionComponent } from '../../componentes/titulo-seccion/titulo-seccion.component';
import { TarjetaCompactaComponent } from '../../componentes/tarjeta-compacta/tarjeta-compacta.component';
import { SinEventosComponent } from '../../componentes/sin-eventos/sin-eventos.component';

@Component({
  selector: 'app-inscripciones',
  templateUrl: './inscripciones.page.html',
  styleUrls: ['./inscripciones.page.scss'],
  imports: [
    RouterLink,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonContent,
    IonButton,
    TituloSeccionComponent,
    TarjetaCompactaComponent,
    SinEventosComponent,
  ],
})
export class InscripcionesPage {
  readonly inscripciones: Evento[] = EVENTOS.filter((e) => e.inscrito);
}
