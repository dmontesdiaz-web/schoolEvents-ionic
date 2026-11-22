import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonButton } from '@ionic/angular';
import { EVENTOS } from '../../datos/eventos';
import { Evento } from '../../modelos/evento';
import { TituloSeccionComponent } from '../../componentes/titulo-seccion/titulo-seccion.component';
import { CalendarioComponent } from '../../componentes/calendario/calendario.component';
import { SinEventosComponent } from '../../componentes/sin-eventos/sin-eventos.component';

@Component({
  selector: 'app-pagina-calendario',
  templateUrl: './calendario.page.html',
  styleUrls: ['./calendario.page.scss'],
  imports: [RouterLink, IonContent, IonButton, TituloSeccionComponent, CalendarioComponent, SinEventosComponent],
})
export class CalendarioPage {
  readonly proximos: Evento[] = EVENTOS.filter((e) => e.estado === 'PROXIMO').sort((a, b) =>
    a.fecha.localeCompare(b.fecha),
  );
}
