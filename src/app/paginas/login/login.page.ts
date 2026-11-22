import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonInput, IonButton, IonLabel, IonIcon } from '@ionic/angular';
import { TituloSeccionComponent } from '../../componentes/titulo-seccion/titulo-seccion.component';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [RouterLink, IonContent, IonInput, IonButton, IonLabel, IonIcon, TituloSeccionComponent],
})
export class LoginPage {}
