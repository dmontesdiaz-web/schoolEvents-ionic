import { Component, input } from '@angular/core';

@Component({
  selector: 'app-sin-eventos',
  templateUrl: './sin-eventos.component.html',
  styleUrls: ['./sin-eventos.component.scss'],
})
export class SinEventosComponent {
  texto = input.required<string>();
  alto = input(false);
}
