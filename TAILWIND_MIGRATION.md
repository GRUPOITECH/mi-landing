# Migración a Tailwind CSS

Rama: `refactor/tailwind`

## Estado

Migración completada. Los estilos se ajustan al diseño original (`master`, `estilos.css`).

## Estructura

- `index.html`: clases de Tailwind directamente en el HTML.
- `input.css`: `@font-face` de Inter, estilos base y unos pocos componentes repetidos (`.contenedor`, `.seccion`, `.seccion-numero`, `.seccion-titulo`, `.lista-check`, `.btn`, `.btn-primary`, `.btn-whatsapp`).
- `tailwind.config.js`: colores, radios (md 8px, lg 12px), fuente Inter, degradado y animaciones.
- `styles.css`: generado, no editar a mano.
- `script.js`: el menú móvil alterna la clase `max-md:hidden`.

## Comandos

```bash
npm run build   # genera styles.css
npm run watch   # regenera al guardar
```

## Pendiente

- Revisar visualmente en navegador (móvil, tablet, escritorio) y comparar con la web original.
- Pull Request y merge a `master`.
