import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css'
})
export class InicioComponent {

  constructor(private router: Router) {}

  navegarACursos() {
    this.router.navigate(['/cursos']);
  }

  navegarARegistro() {
    this.router.navigate(['/registro-curso']);
  }

  navegarALogin() {
    this.router.navigate(['/login']);
  }

  verMasCurso(curso: string) {
    this.router.navigate(['/cursos']);
  }

  verReportes() {
    this.router.navigate(['/cursos']);
  }

  abrirConfiguracion() {
    this.router.navigate(['/login']);
  }

  contactarSoporte() {
    this.router.navigate(['/login']);
  }

}
