import { Routes } from '@angular/router';
import { VitrineComponent } from './features/vitrines/vitrines';

export const routes: Routes = [
    {
        path: 'vitrine',
        component: VitrineComponent
    },
    {
        path:'',
        loadComponent : () =>import('./layouts/layouts').then(a=>a.Layout),
        children:[
    {
        path:'abonnement',
        loadComponent : () =>import('./features/transactions/abonnement/abonnement/abonnement').then(a=>a.Paiement) 
    },
    
        ]
    },
];
