import { Routes } from '@angular/router';
import { Detalhes } from './detalhes/detalhes';
import { Inicio } from './inicio/inicio';

export const routes: Routes = [
     {
        path: "inicio",
        component: Inicio,
    },
    {
        path: "id/:id",
        component: Detalhes,
    },
    {
        path: "",
        redirectTo: "/inicio",
        pathMatch: 'full'
    },
    {
        path: "**",
        redirectTo: "/inicio"
    }
];
