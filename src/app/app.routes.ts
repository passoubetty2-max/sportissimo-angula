import { Routes } from '@angular/router';
import { AppLayoutComponent } from './layout/app-layout/app-layout.component';
import { ActivityForm } from './features/activities/activity-form/activity-form';

export const routes: Routes = [
    {
    path:'',
    component:AppLayoutComponent,
    children:[
        {
        path:'',
        component:ActivityForm,
        }
    ]
    },
];
