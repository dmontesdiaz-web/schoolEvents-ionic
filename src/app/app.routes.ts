import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  {
    path: 'login',
    loadComponent: () => import('./paginas/login/login.page').then((m) => m.LoginPage),
  },
  {
    path: 'registro',
    loadComponent: () => import('./paginas/registro/registro.page').then((m) => m.RegistroPage),
  },

  {
    path: 'app',
    loadComponent: () => import('./paginas/tabs/tabs.page').then((m) => m.TabsPage),
    children: [
      {
        path: 'inicio',
        loadComponent: () => import('./paginas/inicio/inicio.page').then((m) => m.InicioPage),
      },
      {
        path: 'inicio/evento/:id',
        loadComponent: () => import('./paginas/evento-detalle/evento-detalle.page').then((m) => m.EventoDetallePage),
      },
      {
        path: 'inicio/evento/:id/guardado',
        loadComponent: () => import('./paginas/evento-guardado/evento-guardado.page').then((m) => m.EventoGuardadoPage),
      },
      {
        path: 'inicio/evento/:id/entrada',
        loadComponent: () => import('./paginas/entrada/entrada.page').then((m) => m.EntradaPage),
      },
      {
        path: 'inicio/evento/:id/pago',
        loadComponent: () => import('./paginas/pago/pago.page').then((m) => m.PagoPage),
      },
      {
        path: 'inicio/evento/:id/pago/bizum',
        loadComponent: () => import('./paginas/pago-bizum/pago-bizum.page').then((m) => m.PagoBizumPage),
      },
      {
        path: 'inicio/evento/:id/pago/paypal',
        loadComponent: () => import('./paginas/pago-paypal/pago-paypal.page').then((m) => m.PagoPaypalPage),
      },
      {
        path: 'inicio/evento/:id/pago/realizado',
        loadComponent: () => import('./paginas/pago-realizado/pago-realizado.page').then((m) => m.PagoRealizadoPage),
      },
      {
        path: 'inicio/evento/:id/fotos',
        loadComponent: () => import('./paginas/adjuntar-fotos/adjuntar-fotos.page').then((m) => m.AdjuntarFotosPage),
      },
      {
        path: 'inicio/evento/:id/fotos/publicado',
        loadComponent: () =>
          import('./paginas/publicacion-realizada/publicacion-realizada.page').then((m) => m.PublicacionRealizadaPage),
      },

      {
        path: 'calendario',
        loadComponent: () => import('./paginas/calendario/calendario.page').then((m) => m.CalendarioPage),
      },
      {
        path: 'calendario/evento/:id',
        loadComponent: () => import('./paginas/evento-detalle/evento-detalle.page').then((m) => m.EventoDetallePage),
      },

      {
        path: 'notificaciones',
        loadComponent: () => import('./paginas/notificaciones/notificaciones.page').then((m) => m.NotificacionesPage),
      },
      {
        path: 'notificaciones/evento/:id',
        loadComponent: () => import('./paginas/evento-detalle/evento-detalle.page').then((m) => m.EventoDetallePage),
      },

      {
        path: 'perfil',
        loadComponent: () => import('./paginas/perfil/perfil.page').then((m) => m.PerfilPage),
      },
      {
        path: 'perfil/inscripciones',
        loadComponent: () => import('./paginas/inscripciones/inscripciones.page').then((m) => m.InscripcionesPage),
      },
      {
        path: 'perfil/inscripciones/:id',
        loadComponent: () => import('./paginas/entrada/entrada.page').then((m) => m.EntradaPage),
      },
      {
        path: 'perfil/guardados',
        loadComponent: () => import('./paginas/guardados/guardados.page').then((m) => m.GuardadosPage),
      },
      {
        path: 'perfil/guardados/:id',
        loadComponent: () => import('./paginas/evento-detalle/evento-detalle.page').then((m) => m.EventoDetallePage),
      },

      { path: '', redirectTo: 'inicio', pathMatch: 'full' },
    ],
  },

  {
    path: '**',
    loadComponent: () => import('./paginas/no-encontrada/no-encontrada.page').then((m) => m.NoEncontradaPage),
  },
];
