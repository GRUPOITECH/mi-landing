# Migración a Tailwind CSS

Rama: `refactor/tailwind`

## ✅ Completado

- [x] Crear rama `refactor/tailwind` en GitHub
- [x] Instalar Tailwind CSS v3
- [x] Crear `tailwind.config.js` con:
  - Colores personalizados (principal, acento, fondo-oscuro, etc.)
  - Configuración de contenido para scannear `index.html`
- [x] Crear `postcss.config.js`
- [x] Crear `input.css` con directivas Tailwind
- [x] Compilar CSS a `styles.css`
- [x] Crear `.gitignore` para excluir `node_modules`

## 📋 Pendiente

### 1. **Refactorizar index.html a Tailwind** (TAREA GRANDE)
   - Eliminar clases personalizadas
   - Reemplazar con clases de Tailwind
   - Asegurar responsividad
   - Mantener accesibilidad

### 2. **Actualizar enlaces CSS**
   - Cambiar `<link rel="stylesheet" href="estilos.css">` a `<link rel="stylesheet" href="styles.css">`

### 3. **Mantener funcionalidades**
   - Script.js sigue igual
   - Fuentes (Inter) igual

### 4. **Testing**
   - Verificar responsividad en móvil, tablet, desktop
   - Verificar que todo funciona igual que antes
   - Mantener accesibilidad

### 5. **Eliminar archivos antiguos**
   - `estilos.css` (una vez que todo esté migrado)

## 📊 Comparativa

**Antes:**
- CSS personalizado: 1229 líneas
- SIN build process
- Gestión manual de estilos

**Después:**
- Tailwind CSS framework
- Build process automatizado (`npm run build`)
- Clases predefinidas y consistentes
- Mejor mantenimiento

## 🚀 Próximos pasos

1. Refactorizar el HTML usando clases de Tailwind
2. Compilar con `npm run build`
3. Ver en el navegador
4. Hacer ajustes
5. Merge a master cuando esté listo

## 📝 Notas

- El `styles.css` es generado automáticamente, no editar manualmente
- Para cambios en Tailwind, editar `input.css` o `tailwind.config.js`
- Después de cambios, ejecutar `npm run build`
- Para desarrollo con watch: `npm run watch` (una vez completado el setup)

## 🔗 Referencias

- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Tailwind CLI](https://tailwindcss.com/docs/installation#using-the-cli)
