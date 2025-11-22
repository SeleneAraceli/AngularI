import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Autodromos } from './autodromos/autodromos';
import { Idolos } from './idolos/idolos';
import { ProximasCarreras } from './proximas-carreras/proximas-carreras';

export const routes: Routes = [
    {path:'', component: Home},
    {path:'Autodromos', component: Autodromos},
    {path:'Idolos', component: Idolos},
    {path:'ProximasCarreras', component: ProximasCarreras}
];
