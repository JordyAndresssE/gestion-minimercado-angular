# Frontend del Sistema de Minimercado

Evaluación de la materia de Programación Web (frontend). Aplicación en Angular para gestionar las categorías y los productos de un minimercado consumiendo la API del repositorio `productos-categorias-api`.

## Funcionalidades

- Página de inicio con acceso a cada módulo.
- `/categorias`: lista y registra categorías.
- `/productos`: lista y registra productos asociados a una categoría.

## Tecnologías

- Angular 20 con renderizado del lado del servidor
- TypeScript y CSS
- HttpClient para consumir la API REST

## Estructura

El proyecto está en `minimarket-frontend/`:

- `src/app/domain`: modelos `Categoria` y `Producto`.
- `src/app/services`: servicios que consumen `/api/categorias` y `/api/productos`.
- `src/app/pages`: páginas de inicio, categorías y productos.

## Ejecución

Requiere Node.js y la API `productos-categorias-api` desplegada en WildFly. Los servicios apuntan a `http://localhost:18080/evalbackendespinoza/api`; si el servidor usa otro puerto, ajusta la URL en `src/app/services`.

```bash
cd minimarket-frontend
npm install
npm start
```

La aplicación queda disponible en `http://localhost:4200`.
