import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-registro-curso',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './registro-curso.component.html',
  styleUrl: './registro-curso.component.css'
})
export class RegistroCursoComponent {
enviado: boolean = false;
  constructor(private fb:FormBuilder, private router: Router){}
  registroForm:FormGroup=this.fb.group({
    nombre:['', Validators.required], 
    codigoCuso:['', Validators.required],
    docente:['', [Validators.required]],
    fechaInicio:['', [Validators.required]],
    fechaFin:['', [Validators.required]],
    duracion:['', [Validators.required]],
    modalidad:['', [Validators.required]],
    numeroEstudiantes:['', [Validators.required, Validators.min(1)]],
    descripcion:['', [Validators.required]]
  })
  registrar(){
    if(this.registroForm.valid){
      this.enviado=true;
      console.log('Registro Exitoso', this.registroForm.value);
    }else{
      this.registroForm.markAllAsTouched();
    }
  }
  camposSinLlenar = () => {
    return !this.enviado && Object.values(this.registroForm.controls).some(control => 
      control.value && control.value.toString().trim() !== ''
    )
  }
}
