import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonButton, IonIcon } from '@ionic/angular';
import { USUARIO } from '../../datos/usuario';
import { TituloSeccionComponent } from '../../componentes/titulo-seccion/titulo-seccion.component';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  imports: [RouterLink, IonContent, IonButton, IonIcon, TituloSeccionComponent],
})
export class PerfilPage {
  readonly usuario = USUARIO;
}
