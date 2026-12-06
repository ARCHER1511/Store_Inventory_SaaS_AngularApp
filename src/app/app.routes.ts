import { Routes } from '@angular/router';
import {HomePage} from '../app/pages/home-page/home-page'
import {NotfoundPage} from '../app/pages/notfound-page/notfound-page'

export const routes: Routes = [
    {path:'',redirectTo:'/home',pathMatch:'full'},
    {path:'home',component:HomePage,title:'Home'},
    {path:'**',component:NotfoundPage,title:'NotFound'}
];
