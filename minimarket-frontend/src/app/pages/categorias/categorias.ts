import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CategoriaService } from '../../services/categoria.service';
import { Categoria } from '../../domain/categoria.model';

@Component({
  selector: 'app-categorias',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './categorias.html',
  styleUrls: ['./categorias.css']
})
export class CategoriasComponent implements OnInit {
  categorias: Categoria[] = [];
  nuevaCategoria: Categoria = { id: '', nombre: '' };
  mensaje: string = '';
  mensajeTipo: 'success' | 'error' = 'success';

  constructor(private categoriaService: CategoriaService) { }

  ngOnInit(): void {
    this.cargarCategorias();
  }

  cargarCategorias(): void {
    this.categoriaService.obtenerCategorias().subscribe({
      next: (data) => {
        this.categorias = data;
      },
      error: (error) => {
        console.error('Error al cargar categorías', error);
        this.mostrarMensaje('Error al cargar las categorías', 'error');
      }
    });
  }

  guardarCategoria(): void {
    if (!this.nuevaCategoria.id || !this.nuevaCategoria.nombre) {
      this.mostrarMensaje('Todos los campos son obligatorios', 'error');
      return;
    }

    this.categoriaService.guardarCategoria(this.nuevaCategoria).subscribe({
      next: (data) => {
        this.mostrarMensaje('Categoría guardada exitosamente', 'success');
        this.cargarCategorias();
        this.limpiarFormulario();
      },
      error: (error) => {
        console.error('Error al guardar categoría', error);
        this.mostrarMensaje('Error al guardar la categoría', 'error');
      }
    });
  }

  limpiarFormulario(): void {
    this.nuevaCategoria = { id: '', nombre: '' };
  }

  mostrarMensaje(texto: string, tipo: 'success' | 'error'): void {
    this.mensaje = texto;
    this.mensajeTipo = tipo;
    setTimeout(() => {
      this.mensaje = '';
    }, 3000);
  }
}
