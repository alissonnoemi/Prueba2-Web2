import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Curso {
  id?: number;
  nombre: string;
  codigoCuso: string;
  docente: string;
  fechaInicio: string;
  fechaFin: string;
  duracion: number;
  modalidad: string;
  numeroEstudiantes: number;
  descripcion: string;
  fechaCreacion?: string;
}

@Injectable({
  providedIn: 'root'
})
export class CursosService {
  
  private readonly API_URL = 'http://localhost:3000/cursos';

  constructor(private http: HttpClient) { }

  // Obtener todos los cursos
  obtenerCursos(): Observable<Curso[]> {
    return this.http.get<Curso[]>(this.API_URL);
  }

  // Registrar nuevo curso
  registrarCurso(curso: Curso): Observable<Curso> {
    const nuevoCurso = {
      ...curso,
      fechaCreacion: new Date().toISOString()
    };
    return this.http.post<Curso>(this.API_URL, nuevoCurso);
  }
}
