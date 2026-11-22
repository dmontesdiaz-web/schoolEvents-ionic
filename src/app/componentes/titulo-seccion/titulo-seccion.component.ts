import { Component, input } from '@angular/core';
import { IonIcon } from '@ionic/angular';

@Component({
  selector: 'app-titulo-seccion',
  templateUrl: './titulo-seccion.component.html',
  styleUrls: ['./titulo-seccion.component.scss'],
  imports: [IonIcon],
})
export class TituloSeccionComponent {
  texto = input.required<string>();
  icono = input('');
  alineacion = input<'centro' | 'izquierda'>('centro');
  oscuro = input(false);
}
