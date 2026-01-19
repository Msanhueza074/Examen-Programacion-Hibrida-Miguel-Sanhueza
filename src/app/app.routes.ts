import { Routes } from '@angular/router';
import { ListadoPage } from './pages/listado/listado.page';
import { FormularioPage } from './pages/formulario/formulario.page';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'pages/listado',
    pathMatch: 'full'
  },
  {
    path: 'pages/listado',
    component: ListadoPage
  },
  {
    path: 'pages/formulario',
    component: FormularioPage
  }
];
