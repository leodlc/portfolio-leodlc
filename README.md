# Portfolio — Leonardo De La Cadena

Landing page de portfolio basada en el CV, con versión en español e inglés.

Stack: React 19, TypeScript (strict), Vite, CSS Modules, Vitest + Testing Library, oxlint y Prettier.

## Comandos

```bash
npm install          # instalar dependencias
npm run dev          # servidor local en http://localhost:5173
npm test             # tests (Vitest)
npm run lint         # linter (oxlint)
npm run format       # formatear con Prettier
npm run build        # build de producción en dist/
npm run preview      # servir el build localmente
```

## Estructura

```
src/
  app/                 App: compone las secciones de la página
  components/
    layout/            Navbar y Footer
    ui/                Componentes reutilizables: Section, Tag, ButtonLink, Icon, LanguageToggle
  features/            Una carpeta por sección: hero, about, experience, projects, skills, education, contact
  i18n/                Idiomas: tipos, diccionarios es/en, LanguageProvider y hook useTranslation
  data/profile.ts      Datos que no se traducen: nombre, enlaces, tecnologías
  styles/              Design tokens (colores, espacios) y estilos globales
  assets/              Foto de perfil
```

## Cómo editar el contenido

- **Textos:** `src/i18n/locales/es.ts` y `en.ts`. Ambos implementan el tipo `Translations`, así que si falta una clave en un idioma TypeScript marca error, y un test verifica que las listas tengan el mismo largo.
- **Enlaces y tecnologías:** `src/data/profile.ts`.
- **Colores:** `src/styles/tokens.css`. La paleta sale de la foto de perfil: fondo casi negro con acentos magenta (`#d0308f`) y verde (`#1fae6a`).

## Idioma

El botón de la barra superior cambia entre español e inglés. La elección se guarda en `localStorage` y actualiza `<html lang>`, el título y la descripción de la página. Por defecto se muestra en español.
