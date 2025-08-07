import { CanMatchFn } from '@angular/router';
import { AutenticacionService } from '../services/autenticacion.service';
import { inject } from '@angular/core';

export const loginCanMatchGuard: CanMatchFn = (route, segments) => {
  const authService = inject(AutenticacionService);
  // Permitir acceso al login solo si NO está logueado
  return !authService.sesionIniciada();
};
