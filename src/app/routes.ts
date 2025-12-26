import {Routes} from '@angular/router';

export default [
  {
    path: 'bar',
    loadComponent: () => import('./bar/bar'),
  },
  {
    path: 'baz',
    loadComponent: () => import('./baz/baz'),
  }
] as Routes;
