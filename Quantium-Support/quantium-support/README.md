# Quantium Support (React)

Migración del proyecto "Antiguo" a un frontend en React con Vite, conservando el look & feel original y separando responsabilidades por páginas, componentes, servicios y modelos.

## Estructura de carpetas

src/
- components/
  - layout/ Sidebar.jsx, Header.jsx, Layout.jsx
  - ui/ StatCard.jsx (y futuros componentes reutilizables)
- models/ Tipos JSDoc: cliente.js, incidencia.js, garantia.js, reporte.js, rol.js
- pages/ Dashboard.jsx (y futuros: Clientes, Incidencias, Garantías, Reportes, Roles)
- services/ apiClient.js (y futuros módulos de dominio)
- styles/ styles.css (estilos migrados de Antiguo/Css/styles.css)
- main.jsx, App.jsx

## API

- Todas las peticiones apuntan a `/api`. En desarrollo, Vite proxy reenviará a `http://localhost:3000` (configurado en `vite.config.js`).
- Ajusta endpoints en `src/services/apiClient.js` para que coincidan con tu backend real.

## Cómo ejecutar

1. Instalar dependencias
	- npm install
2. Desarrollo
	- npm run dev
3. Build
	- npm run build

## Notas de migración

- No se usan PHP ni carpetas `Controllers/Database/Views` del legado.
- Estilos de `Antiguo/Css/styles.css` se migraron a `src/styles/styles.css` y se importan desde `src/main.jsx`.
- Íconos por CDN de Font Awesome se agregaron en `index.html`.
- Imágenes: `Antiguo/Img` está vacío, por lo que no hay imágenes que mover actualmente. Si agregas, colócalas en `src/assets/images` y actualiza las rutas.

## Próximos pasos

- Implementar páginas/modales funcionales (Clientes, Incidencias, Garantías, Reportes, Roles) usando componentes y llamadas a la API real.
- Portar la lógica de calendario y tablas desde el legado a componentes React con hooks.
- Añadir routing (react-router) para navegar por páginas además de modales si se desea.
