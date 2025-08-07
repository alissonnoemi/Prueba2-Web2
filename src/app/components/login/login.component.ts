import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AutenticacionService } from '../../services/autenticacion.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink, ReactiveFormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  loginForm: FormGroup;
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private authServicio: AutenticacionService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
      rememberMe: [false]
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      this.errorMessage = '';
      
      const email = this.loginForm.get('email')?.value;
      const password = this.loginForm.get('password')?.value;
      
      this.authServicio.validarUsuario(email, password).subscribe({
        next: (sesionExitosa) => {
          if (sesionExitosa) {
            const redireccion = localStorage.getItem('redirectUrl') || '/home';
            localStorage.removeItem('redirectUrl');
            this.router.navigateByUrl(redireccion);
          } else {
            this.errorMessage = 'Usuario y contraseña incorrectos';
          }
        },
        error: (error) => {
          this.errorMessage = 'Error de conexión. Intenta nuevamente.';
          console.error('Error en login:', error);
        }
      });
    }
  }
}
