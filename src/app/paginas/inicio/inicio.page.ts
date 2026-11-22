import { Component } from '@angular/core';
import { IonContent, IonIcon } from '@ionic/angular';
import { EVENTOS } from '../../datos/eventos';
import { USUARIO } from '../../datos/usuario';
import { Evento } from '../../modelos/evento';
import { TarjetaEventoComponent } from '../../componentes/tarjeta-evento/tarjeta-evento.component';
import { SinEventosComponent } from '../../componentes/sin-eventos/sin-eventos.component';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  imports: [IonContent, IonIcon, TarjetaEventoComponent, SinEventosComponent],
})
export class InicioPage {
  readonly usuario = USUARIO;

  get destacados(): Evento[] {
    return EVENTOS.filter((e) => e.estado === 'PROXIMO');
  }

  get finalizados(): Evento[] {
    return EVENTOS.filter((e) => e.estado === 'FINALIZADO');
  }
}
