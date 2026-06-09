# BibliotecaFront

Frontend Angular 20 para el Sistema de Gestión de Biblioteca Universitaria.

## Stack

- Angular 20
- Tailwind CSS 3.4
- Componentes visuales estilo shadcn/ui
- `@lucide/angular` para iconografía
- `class-variance-authority`, `clsx` y `tailwind-merge` para variantes de clases

## Ejecutar localmente

```bash
npm install
npm start
```

La aplicación se abre en `http://localhost:4200`.

> Nota: este proyecto está dentro de una carpeta con `#` en el nombre (`Practica#3`).
> Por eso `npm start` compila y sirve el build estático, evitando un problema de Vite con rutas que contienen `#`.
> Si mueves o renombras la carpeta a una ruta sin `#`, también puedes usar `npm run dev` para live reload.

## Base de datos

La interfaz está preparada para conectarse con la API REST del backend PHP Light usando la base PostgreSQL llamada `biblioteca`.
