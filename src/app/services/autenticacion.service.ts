import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Usuario {
  id?: number;
  nombre: string;
  email: string;
  password: string;
  profesion: string;
  fecha: string;
  fechaRegistro?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AutenticacionService {

  constructor(private http: HttpClient) {}
  
  validarUsuario(email: string, password: string): Observable<boolean> {
    return this.http.get<Usuario[]>('http://localhost:3000/users').pipe(
      map(usuarios => {
        const usuario = usuarios.find(u => u.email === email && u.password === password);
        if (usuario) {
          localStorage.setItem('user', JSON.stringify(usuario));
          return true;
        }
        return false;
      })
    );
  }
  
  registrarUsuario(usuario: Usuario): Observable<Usuario> {
    const nuevoUsuario = {
      ...usuario,
      fechaRegistro: new Date().toISOString()
    };
    return this.http.post<Usuario>('http://localhost:3000/users', nuevoUsuario);
  }
  
  sesionIniciada = () => {
    return localStorage.getItem('user') !== null;
  };
  
  logout = () => {
    localStorage.removeItem('user');
  };
}
