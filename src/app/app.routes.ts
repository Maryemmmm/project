import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { ListConf } from './pages/list-conf/list-conf';
import { NOT_FOUND } from '@angular/core/primitives/di';
import { NotFoundError } from 'rxjs';
import { NotFound } from './pages/not-found/not-found';

//preparation tableau des routes 
export const routes: Routes = [
    {path:"home",component:Home},
    {path:"list",component:ListConf},
    {path:"", redirectTo:"home", pathMatch:"full"},
    {path:"**", component:NotFound},
];
 
