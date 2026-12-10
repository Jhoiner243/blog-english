# Code, Coffee & English — blog de inglés

Evidencia **GA4-240202501-AA1-EV03 (Blog)** del programa Análisis y desarrollo de software.
Aprendiz: Jhoiner Martinez · Ficha 3389049 · Instructor: Christian Vesga.

Sitio hecho con **React 19 + Vite**. Es un sitio estático: se compila a HTML, CSS y JS,
así que carga rápido y se publica gratis en Vercel sin configurar nada.

## Entradas del blog

Siete posts, dos de ellos los temas obligatorios de la guía:

1. Family — *Welcome! My family and me*
2. Hobbies — *What I do in my free time*
3. Work — *Working as a software developer in training*
4. Travel — *A trip I would like to take*
5. Current events — *El Niño, water and electricity in Colombia*
6. **Critical thinking and media literacy** — *How to read the news without being fooled*
7. **Crime and punishment** — *What is the purpose of a punishment?*

Cada post tiene su lista de vocabulario (inglés–español) y una nota de gramática.

## Cómo editar el contenido

Todo el texto está en **`src/data/posts.js`**. No hace falta tocar los componentes:

- `title`, `summary` y `body` (cada párrafo es una cadena del arreglo).
- `vocab`: pares `['english word', 'palabra en español']`.
- `grammar`: la estructura gramatical que practica el post.
- `author`: tu nombre, ficha e instructor (aparecen en la portada y el pie).

## Correr el proyecto en tu computador

Necesitas Node.js 20 o superior (https://nodejs.org).

```bash
npm install     # instala las dependencias (una sola vez)
npm run dev     # abre http://localhost:5173
npm run build   # genera la carpeta dist/ lista para publicar
npm run preview # revisa la versión compilada
```

## Publicar en Vercel

**Opción A — desde GitHub (recomendada)**

1. Sube esta carpeta a un repositorio nuevo en GitHub.
2. Entra a https://vercel.com y crea una cuenta (puedes usar tu cuenta de GitHub).
3. Haz clic en **Add New… → Project** e importa el repositorio.
4. Vercel detecta Vite solo. Deja los valores que propone:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Clic en **Deploy**. En menos de un minuto tendrás una URL del tipo
   `https://code-coffee-english.vercel.app`, que es la que entregas como evidencia.

Cada vez que hagas `git push`, Vercel vuelve a publicar el sitio automáticamente.

**Opción B — desde la terminal, sin GitHub**

```bash
npm i -g vercel
vercel          # primera publicación (te pide iniciar sesión)
vercel --prod   # publica la versión definitiva
```

## Estructura

```
index.html            página base
vercel.json           configuración de Vercel (framework vite, salida dist)
src/
  main.jsx            punto de entrada de React
  App.jsx             portada, filtros por tema y navegación por #hash
  styles.css          estilos y tema claro/oscuro
  utils.js            tiempo de lectura y formato de fecha
  data/posts.js       >>> el contenido del blog <<<
  components/         PostCard, PostView, ThemeToggle, Bold
```

## Nota

Los datos personales de los posts (familia, aficiones, viajes) son un texto de ejemplo.
Cámbialos en `src/data/posts.js` por tu propia información antes de entregar la evidencia.
