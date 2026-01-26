import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { CategoriasComponent } from './pages/categorias/categorias';
import { ProductosComponent } from './pages/productos/productos';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'categorias', component: CategoriasComponent },
    { path: 'productos', component: ProductosComponent },
    { path: '**', redirectTo: '' }
];
