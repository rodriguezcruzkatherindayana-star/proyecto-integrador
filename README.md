# Proyecto Integrador · Módulo 1 JavaScript

Aplicación web responsiva que consume la API pública de **Rick and Morty** para explorar personajes mediante búsqueda y filtros. Incluye modo claro/oscuro persistente y despliegue listo para GitHub Pages.

## 🚀 Características

- Consumo de la API de Rick and Morty mediante `fetch`.
- Búsqueda por nombre y filtro por estado (vivo, muerto, desconocido).
- Renderizado dinámico de tarjetas con imagen, especie, origen, localización y cantidad de apariciones.
- Modo oscuro/claro con almacenamiento de la preferencia en `localStorage`.
- Diseño mobile-first con CSS Grid y variables CSS.
- Accesibilidad mejorada con mensajes de estado, foco visible y soporte para `prefers-reduced-motion`.

## 🗂️ Estructura de archivos

```
.
├── assets/           # Recursos estáticos (imágenes, iconos, etc.)
├── index.html        # Estructura base de la aplicación
├── styles.css        # Estilos y sistema de diseño
├── index.js          # Lógica de negocio y consumo de la API
└── README.md         # Documentación del proyecto
```

## 🛠️ Tecnologías

- HTML5 semántico
- CSS3 (Flexbox, Grid, variables, media queries)
- JavaScript (ES6+)
- Fetch API
- LocalStorage

## ⚙️ Puesta en marcha

1. Clona el repositorio o descarga el ZIP.
2. Abre la carpeta del proyecto en tu editor (VS Code recomendado).
3. Inicia una extensión de servidor local (Live Server, Web Server for Chrome o similar) **o** abre `index.html` directamente en el navegador.
4. Interactúa con la interfaz: busca personajes, cambia filtros y prueba el modo oscuro.

> 📌 Para desplegar en GitHub Pages, sube el contenido del proyecto a tu repositorio público y habilita Pages apuntando a la rama principal.

## 🌐 API utilizada

- **Rick and Morty API**  
  Endpoint principal: `https://rickandmortyapi.com/api/character`  
  Documentación oficial: [https://rickandmortyapi.com/](https://rickandmortyapi.com/)

La aplicación realiza peticiones GET con parámetros de búsqueda (`name`) y filtro (`status`). Incluye manejo de errores y mensajes al usuario en caso de respuestas vacías (404) o errores de red.

## ✅ Checklist de entrega

- [x] Estructura de archivos solicitada.
- [x] HTML semántico y responsivo.
- [x] Modo oscuro/claro con persistencia.
- [x] Consumo de API con manejo de errores.
- [x] Tarjetas dinámicas con datos relevantes.
- [x] Diseño mobile-first (mobile, tablet, desktop).
- [x] Documentación actualizada.

## 🧪 Pruebas manuales sugeridas

- Buscar distintos personajes y validar que los resultados cambian.
- Probar filtros por estado individualmente y combinados con la búsqueda.
- Recargar la página y confirmar que el modo oscuro/claro se mantiene.
- Revisar en tamaños de pantalla 375 px, 768 px y 1280 px.
- Desconectar temporalmente la red para observar el mensaje de error.

## 🔭 Posibles mejoras

- Añadir paginación y control de páginas siguientes.
- Aumentar la cobertura de filtros (especie, género, tipo).
- Incluir skeleton loaders mientras se cargan los datos.
- Guardar las búsquedas recientes en `localStorage`.
- Integrar pruebas automatizadas (Playwright, Cypress).

---

Proyecto desarrollado como parte del **Módulo 1: JavaScript Junior Developer (Web Foundations & Coding Skills)** de DevSenior.

