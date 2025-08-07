import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CursosService, Curso } from '../../services/cursos.service';
import { NombrePipe } from '../../pipes/nombre.pipe';
import { DuracionPipe } from '../../pipes/duracion.pipe';

@Component({
  selector: 'app-registro-curso',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, NombrePipe, DuracionPipe],
  templateUrl: './registro-curso.component.html',
  styleUrl: './registro-curso.component.css'
})
export class RegistroCursoComponent {
  enviado: boolean = false;

  constructor(
    private fb: FormBuilder, 
    private router: Router,
    private cursosService: CursosService
  ) {}

  registroForm: FormGroup = this.fb.group({
    nombre: ['', Validators.required], 
    codigoCuso: ['', Validators.required],
    docente: ['', [Validators.required]],
    fechaInicio: ['', [Validators.required]],
    fechaFin: ['', [Validators.required]],
    duracion: ['', [Validators.required]],
    modalidad: ['', [Validators.required]],
    numeroEstudiantes: ['', [Validators.required, Validators.min(1)]],
    descripcion: ['', [Validators.required]]
  });

  registrar() {
    if (this.registroForm.valid) {
      const formData = this.registroForm.value;
      const curso: Curso = {
        nombre: formData.nombre,
        codigoCuso: formData.codigoCuso,
        docente: formData.docente,
        fechaInicio: formData.fechaInicio,
        fechaFin: formData.fechaFin,
        duracion: parseInt(formData.duracion),
        modalidad: formData.modalidad,
        numeroEstudiantes: parseInt(formData.numeroEstudiantes),
        descripcion: formData.descripcion
      };

      this.cursosService.registrarCurso(curso).subscribe({
        next: (cursoCreado) => {
          this.enviado = true;
          console.log('Curso registrado exitosamente:', cursoCreado);
          
          // Redirigir a la lista de cursos después de 2 segundos
          setTimeout(() => {
            this.router.navigate(['/lista-cursos']);
          }, 2000);
        },
        error: (error) => {
          console.error('Error al registrar curso:', error);
        }
      });
    } else {
      this.registroForm.markAllAsTouched();
    }
  }

  camposSinLlenar = () => {
    return !this.enviado && Object.values(this.registroForm.controls).some(control => 
      control.value && control.value.toString().trim() !== ''
    )
  }
}
