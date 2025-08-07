import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'duracion',
  standalone: true
})
export class DuracionPipe implements PipeTransform {

  transform(valor: number): string {
    const horas = Math.floor(valor / 60);
    const minutos = valor % 60;
    return `${horas}h ${minutos}m`;
  }

}
