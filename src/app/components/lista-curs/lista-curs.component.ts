import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CursosService, Curso } from '../../services/cursos.service';

@Component({
  selector: 'app-lista-curs',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-curs.component.html',
  styleUrl: './lista-curs.component.css'
})
export class ListaCursComponent implements OnInit {
  cursos: Curso[] = [];

  constructor(private cursosService: CursosService) {}

  ngOnInit() {
    this.cargarCursos();
  }

  cargarCursos() {
    this.cursosService.obtenerCursos().subscribe({
      next: (cursos) => {
        this.cursos = cursos;
      },
      error: (error) => {
        console.error('Error al cargar cursos:', error);
      }
    });
  }
}
