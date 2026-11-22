import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonButton, IonIcon } from '@ionic/angular';
import { EVENTOS } from '../../datos/eventos';
import { Evento } from '../../modelos/evento';
import { TituloSeccionComponent } from '../../componentes/titulo-seccion/titulo-seccion.component';
import { TarjetaCompactaComponent } from '../../componentes/tarjeta-compacta/tarjeta-compacta.component';
import { SinEventosComponent } from '../../componentes/sin-eventos/sin-eventos.component';

@Component({
  selector: 'app-guardados',
  templateUrl: './guardados.page.html',
  styleUrls: ['./guardados.page.scss'],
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
    TarjetaCompactaComponent,
    SinEventosComponent,
  ],
})
export class GuardadosPage {
  guardados: Evento[] = EVENTOS.filter((e) => e.guardado);

  quitar(id: number) {
    this.guardados = this.guardados.filter((e) => e.id !== id);
  }
}
