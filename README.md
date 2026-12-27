# Portfolio interactivo de Sol

Portfolio personal ambientado en una habitación ilustrada. Explora sus objetos para descubrir proyectos, trayectoria, habilidades, formación, aficiones y formas de contacto.

## Experiencia

- Escena interactiva con objetos seleccionables y transiciones animadas.
- Contenido en español e inglés.
- Ambientes de día, atardecer, noche y lluvia.
- Navegación por teclado, etiquetas accesibles y preferencias de movimiento reducido.
- Galería de proyectos, certificaciones, música y fotografías de Veigar.

## Tecnologías

Next.js, React, TypeScript, PixiJS, GSAP y Motion.

## Instalación local

Requisitos: Node.js 20.9 o superior y npm.

```bash
npm ci
npm run dev
```

Abre [http://127.0.0.1:3000](http://127.0.0.1:3000).

## Compilación de producción

```bash
npm run build
npm start
```

## Estructura

| Ruta | Contenido |
| --- | --- |
| `app/` | Interfaz, paneles y estilos |
| `src/scene/` | Escena, interacciones y efectos |
| `src/content/` | Contenido del portfolio e idiomas |
| `src/skills-research/` | Datos y conexiones del árbol de habilidades |
| `public/` | Ilustraciones, imágenes y fuentes |

Para actualizar el contenido personal, edita los archivos de `src/content/`. Los recursos visuales de la escena se encuentran en `public/scene/`.
