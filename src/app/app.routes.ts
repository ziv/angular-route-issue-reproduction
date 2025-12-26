import { Routes } from '@angular/router';

// reproduction for both load together

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./foo/foo'),
    loadChildren: () => import('./routes'),
  }
];
