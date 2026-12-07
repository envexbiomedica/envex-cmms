# Cómo subirlo bien a GitHub (léeme primero)

El error "Could not resolve ./components/ErrorBoundary.jsx from src/main.jsx"
salía porque Vercel construía con el main.jsx VIEJO del repo, no con el nuevo.
Este ZIP ya trae main.jsx limpio (6 líneas, sin ErrorBoundary) + el componente
ErrorBoundary por si algún archivo viejo del repo lo sigue importando.

PASOS:
1. En GitHub, entra al repo envex-cmms y a la carpeta ENVEX-React-Vercel-Supabase/.
2. BORRA TODO lo que haya adentro de esa carpeta (App_*.jsx, main.jsx viejo, etc.).
   Si no borras lo viejo, lo viejo y lo nuevo se mezclan y el build vuelve a fallar.
3. Descomprime este ZIP UNA vez en una carpeta vacía de tu PC.
4. Sube los archivos del ZIP adentro de ENVEX-React-Vercel-Supabase/ respetando
   las subcarpetas: src/ , src/components/ , public/avatars/ , public/icons/.
5. Verifica en GitHub que exista ENVEX-React-Vercel-Supabase/src/main.jsx
   con solo 6 líneas y que NO importe ErrorBoundary.
6. Vercel redespliega solo. Debe terminar en verde.
