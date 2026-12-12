import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'producto', pathMatch: 'full' },
  {
    path: 'categoria',
    title: 'Categorías',
    loadComponent: () => import('./pages/categoria/categoria-page').then(m => m.CategoriaPage)
  },
  {
    path: 'producto',
    title: 'Productos',
    loadComponent: () => import('./pages/producto/producto-page').then(m => m.ProductoPage)
  },
  { path: '**', redirectTo: 'producto' }
];
