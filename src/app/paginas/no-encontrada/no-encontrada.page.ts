import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonButton, IonIcon } from '@ionic/angular';
import { SinEventosComponent } from '../../componentes/sin-eventos/sin-eventos.component';
import { TituloSeccionComponent } from '../../componentes/titulo-seccion/titulo-seccion.component';

@Component({
  selector: 'app-no-encontrada',
  templateUrl: './no-encontrada.page.html',
  styleUrls: ['./no-encontrada.page.scss'],
  imports: [RouterLink, IonContent, IonButton, IonIcon, SinEventosComponent, TituloSeccionComponent],
})
export class NoEncontradaPage {}
