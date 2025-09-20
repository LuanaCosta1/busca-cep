import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: 'cep', loadComponent: () => import('./feature/cep/cep.component').then(m => m.CepComponent) },
    { path: '', redirectTo: 'cep', pathMatch: 'full' }
];
