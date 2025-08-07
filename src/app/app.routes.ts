import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ListaCursComponent } from './components/lista-curs/lista-curs.component';
import { RegistroCursoComponent } from './components/registro-curso/registro-curso.component';
import { LoginComponent } from './components/login/login.component';

export const routes: Routes = [
    {path:'home', component:HomeComponent},
    {path:'cursos', component:ListaCursComponent},
    {path:'registro-curso', component:RegistroCursoComponent},
    {path:'login', component:LoginComponent},
    {path:'', redirectTo:'/home', pathMatch:'full'},
];
