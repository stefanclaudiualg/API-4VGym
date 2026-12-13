import { Routes } from '@angular/router';
import { PaginaActividadesComponent } from './paginas/pagina-actividades/pagina-actividades';
import { PaginaMonitoresComponent } from './paginas/pagina-monitores/pagina-monitores';

export const routes: Routes = [
  { path: '', redirectTo: 'actividades', pathMatch: 'full' },
  { path: 'actividades', component: PaginaActividadesComponent },
  { path: 'monitores', component: PaginaMonitoresComponent },
  { path: '**', redirectTo: 'actividades' },
];
