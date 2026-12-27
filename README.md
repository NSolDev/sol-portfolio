# Portfolio interactivo

Portfolio personal interactivo de Natasha Solange Marcos Curbalan, desarrollado con Next.js, React y TypeScript.

La experiencia está ambientada en una habitación ilustrada cuyos objetos permiten explorar proyectos, trayectoria profesional, habilidades y aficiones.

## Demo

[Visitar el portfolio](https://nsoldev-portfolio.vercel.app/)

## Características

- Habitación ilustrada con objetos interactivos.
- Animaciones y transiciones con GSAP y Motion.
- Escena gráfica con PixiJS.
- Contenido en español e inglés.
- Ambientes de día, atardecer, noche y lluvia.
- Galerías de proyectos y certificaciones.
- Trayectoria profesional y árbol de habilidades.
- Galerías de música, aficiones y fotografías de Veigar.
- Navegación por teclado y soporte para movimiento reducido.

## Tecnologías

| Tecnología | Uso |
|---|---|
| Next.js | Framework y generación de la aplicación |
| React | Componentes e interfaz |
| TypeScript | Tipado estático |
| PixiJS 8 | Renderizado de la escena interactiva |
| GSAP | Animaciones y transiciones |
| Motion | Animaciones de interfaz |
| Vercel | Despliegue en producción |

## Instalación local

### Requisitos

- Node.js 20.9 o superior.
- npm.
- Git.

### Clonar el repositorio

```bash
git clone https://github.com/NSolDev/sol-portfolio.git
cd sol-portfolio
```

### Instalar dependencias

```bash
npm ci
```

### Iniciar el entorno de desarrollo

```bash
npm run dev
```

Abrir [http://127.0.0.1:3000](http://127.0.0.1:3000).

## Compilación de producción

```bash
npm run build
npm start
```

## Comandos disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Genera la compilación de producción |
| `npm start` | Inicia la aplicación compilada |

## Estructura del proyecto

```text
portfolio/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── ...
├── src/
│   ├── content/
│   ├── scene/
│   └── skills-research/
├── public/
│   ├── documents/
│   ├── fonts/
│   ├── images/
│   ├── portraits/
│   └── scene/
├── next.config.ts
├── package.json
└── tsconfig.json
```

- `app/` — Interfaz, paneles, estilos y rutas.
- `src/content/` — Contenido personal y traducciones.
- `src/scene/` — Renderizado, interacciones y efectos.
- `src/skills-research/` — Datos del árbol de habilidades.
- `public/` — Recursos gráficos, fuentes y documentos.

## Personalización

El contenido se encuentra principalmente en `src/content/`.

Desde esta carpeta se pueden actualizar

- Información personal.
- Proyectos y enlaces.
- Experiencia profesional.
- Habilidades y certificaciones.
- Aficiones y música.
- Redes sociales y contacto.

Las ilustraciones de la escena se encuentran en `public/scene/`.

## Despliegue en Vercel

El proyecto está conectado a GitHub mediante la integración de Vercel.

Para desplegar una nueva versión de producción, se envían los cambios a la rama `main`.

Vercel detecta Next.js y ejecuta la compilación automáticamente.

## Contacto

- [GitHub](https://github.com/NSolDev)
- [LinkedIn](https://www.linkedin.com/in/natashasolange/)
- [Portfolio](https://nsoldev-portfolio.vercel.app/)
