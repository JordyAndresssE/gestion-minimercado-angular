import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../../services/producto.service';
import { CategoriaService } from '../../services/categoria.service';
import { Producto } from '../../domain/producto.model';
import { Categoria } from '../../domain/categoria.model';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './productos.html',
  styleUrls: ['./productos.css']
})
export class ProductosComponent implements OnInit {
  productos: Producto[] = [];
  categorias: Categoria[] = [];
  nuevoProducto: Producto = {
    id: '',
    nombre: '',
    precio: 0,
    categoria: { id: '', nombre: '' }
  };
  mensaje: string = '';
  mensajeTipo: 'success' | 'error' = 'success';

  constructor(
    private productoService: ProductoService,
    private categoriaService: CategoriaService
  ) { }

  ngOnInit(): void {
    this.cargarProductos();
    this.cargarCategorias();
  }

  cargarProductos(): void {
    this.productoService.obtenerProductos().subscribe({
      next: (data) => {
        this.productos = data;
      },
      error: (error) => {
        console.error('Error al cargar productos', error);
        this.mostrarMensaje('Error al cargar los productos', 'error');
      }
    });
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

  guardarProducto(): void {
    if (!this.nuevoProducto.id || !this.nuevoProducto.nombre ||
      this.nuevoProducto.precio <= 0 || !this.nuevoProducto.categoria.id) {
      this.mostrarMensaje('Todos los campos son obligatorios y el precio debe ser mayor a cero', 'error');
      return;
    }

    this.productoService.guardarProducto(this.nuevoProducto).subscribe({
      next: (data) => {
        this.mostrarMensaje('Producto guardado exitosamente', 'success');
        this.cargarProductos();
        this.limpiarFormulario();
      },
      error: (error) => {
        console.error('Error al guardar producto', error);
        this.mostrarMensaje('Error al guardar el producto', 'error');
      }
    });
  }

  limpiarFormulario(): void {
    this.nuevoProducto = {
      id: '',
      nombre: '',
      precio: 0,
      categoria: { id: '', nombre: '' }
    };
  }

  mostrarMensaje(texto: string, tipo: 'success' | 'error'): void {
    this.mensaje = texto;
    this.mensajeTipo = tipo;
    setTimeout(() => {
      this.mensaje = '';
    }, 3000);
  }
}
