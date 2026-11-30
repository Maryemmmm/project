import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { ListConf } from './pages/list-conf/list-conf';
import { NOT_FOUND } from '@angular/core/primitives/di';
import { NotFoundError } from 'rxjs';
import { NotFound } from './pages/not-found/not-found';
import { DetailConference } from './pages/detail-conference/detail-conference';

//preparation tableau des routes 
export const routes: Routes = [
    {path:"home",component:Home},
    {path:"list",component:ListConf},
    {path:"", redirectTo:"home", pathMatch:"full"},
    {path:"conference/:id",component:DetailConference},
    {path:"**", component:NotFound},
];
 
