import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ListaCursComponent } from './components/lista-curs/lista-curs.component';
import { RegistroCursoComponent } from './components/registro-curso/registro-curso.component';
import { LoginComponent } from './components/login/login.component';
import { RegistroUsuariosComponent } from './components/registro-usuarios/registro-usuarios.component';
import { autenticaGuard } from './guards/autentica.guard';
import { loginCanMatchGuard } from './guards/login-can-match.guard';

export const routes: Routes = [
    {path: '', redirectTo: '/home', pathMatch: 'full'},
    {path:'home', component:HomeComponent},
    {path:'cursos', component:ListaCursComponent},
    {path:'registro-curso', component:RegistroCursoComponent, canActivate:[autenticaGuard]},
    {path:'login', component:LoginComponent, canMatch:[loginCanMatchGuard]},
    {path:'registro-usuario', component:RegistroUsuariosComponent},
    {path: '**', redirectTo: '/home'}
];
