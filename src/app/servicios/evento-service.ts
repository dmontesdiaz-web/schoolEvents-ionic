import { Service } from '@angular/core';

import { environment } from '../../environments/environment';

@Service()
export class EventoService {
  private url = `${environment.apiUrl}/eventos`;
}
