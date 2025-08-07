import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-registro-usuarios',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './registro-usuarios.component.html',
  styleUrl: './registro-usuarios.component.css'
})
export class RegistroUsuariosComponent {
 enviado: boolean = false;
  constructor(private fb:FormBuilder, private router: Router){}
  registroForm:FormGroup=this.fb.group({
    nombre:['', Validators.required], 
    profesion:['', [Validators.required]],
    fecha:['', [Validators.required]],
    correo:['', [Validators.required, Validators.email]],
    contrasenia:['', [Validators.required, Validators.minLength(6), Validators.maxLength(10)]]
  })
  registrar(){
    if(this.registroForm.valid){
      this.enviado=true;
      console.log('Registro Exitoso', this.registroForm.value);
    }else{
      this.registroForm.markAllAsTouched();
    }
  }
  camposSinLlenar=()=>{
    return !this.enviado && Object.values(this.registroForm).some(valor=>valor.trim?.()!=='')
  }
}
