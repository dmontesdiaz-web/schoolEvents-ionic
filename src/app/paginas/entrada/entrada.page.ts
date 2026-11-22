import { Component, input } from '@angular/core';
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonIcon } from '@ionic/angular';
import { EVENTOS } from '../../datos/eventos';
import { Evento } from '../../modelos/evento';
import { TituloSeccionComponent } from '../../componentes/titulo-seccion/titulo-seccion.component';
import { SinEventosComponent } from '../../componentes/sin-eventos/sin-eventos.component';

@Component({
  selector: 'app-entrada',
  templateUrl: './entrada.page.html',
  styleUrls: ['./entrada.page.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonContent,
    IonIcon,
    TituloSeccionComponent,
    SinEventosComponent,
  ],
})
export class EntradaPage {
  id = input<string>();
  readonly pasos = [
    'Mantén la pantalla de tu móvil con el brillo al máximo.',
    'Presenta el código al personal de control para su lectura.',
    '¡Listo! Accede a la sala y toma tu asiento.',
  ];

  get evento(): Evento | undefined {
    return EVENTOS.find((e) => e.id === Number(this.id()));
  }
}
