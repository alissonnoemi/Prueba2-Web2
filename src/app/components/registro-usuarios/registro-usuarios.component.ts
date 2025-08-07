import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AutenticacionService, Usuario } from '../../services/autenticacion.service';

@Component({
  selector: 'app-registro-usuarios',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './registro-usuarios.component.html',
  styleUrl: './registro-usuarios.component.css'
})
export class RegistroUsuariosComponent {
  enviado: boolean = false;

  constructor(
    private fb: FormBuilder, 
    private router: Router,
    private autenticacionService: AutenticacionService
  ) {}

  registroForm: FormGroup = this.fb.group({
    nombre: ['', Validators.required], 
    profesion: ['', [Validators.required]],
    fecha: ['', [Validators.required]],
    correo: ['', [Validators.required, Validators.email]],
    contrasenia: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(10)]]
  });

  registrar() {
    if (this.registroForm.valid) {
      const formData = this.registroForm.value;
      const usuario: Usuario = {
        nombre: formData.nombre,
        email: formData.correo,
        password: formData.contrasenia,
        profesion: formData.profesion,
        fecha: formData.fecha
      };

      this.autenticacionService.registrarUsuario(usuario).subscribe({
        next: (usuarioCreado) => {
          this.enviado = true;
          console.log('Usuario registrado exitosamente:', usuarioCreado);
          
          // Redirigir al login después de 2 segundos
          setTimeout(() => {
            this.router.navigate(['/login']);
          }, 2000);
        },
        error: (error) => {
          console.error('Error al registrar usuario:', error);
        }
      });
    } else {
      this.registroForm.markAllAsTouched();
    }
  }

  camposSinLlenar = () => {
    return !this.enviado && Object.values(this.registroForm.controls).some(control => control.value.trim() !== '');
  }
}
