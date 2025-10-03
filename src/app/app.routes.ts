import { Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout.component';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      {
        path: '',
        redirectTo: 'batch-identity',
        pathMatch: 'full'
      },
      {
        path: 'batch-identity',
        loadComponent: () => import('./pages/batch-identity/batch-identity.component').then(m => m.BatchIdentityComponent)
      },
      {
        path: '**',
        redirectTo: 'batch-identity'
      }
    ]
  }
];
