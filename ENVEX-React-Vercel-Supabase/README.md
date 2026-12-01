# ENVEX CMMS React + Vercel + Supabase - Gratis

## Todo gratis
- React + Vite: gratis, es el codigo
- Vercel: gratis, te da tu link .vercel.app
- Supabase: gratis, base de datos real, tiempo real
- GitHub: gratis, para guardar tu codigo

## Como subirlo a Vercel en 3 minutos
1. Ve a github.com, crea repo nuevo `envex-cmms`, sube toda esta carpeta
2. Ve a vercel.com, Add New > Project > Importa tu repo de GitHub
3. Vercel detecta Vite solo, dale Deploy
4. Te da tu link .vercel.app, ya conectado a Supabase, no pegues llaves

## Usuarios
admin / envex2026, ingeniero1 / envex123, kevinserrano / envex123

### Tarjetas clicables y botones unificados
- **Clientes (Condensada):** se quitó el botón "Ver ficha →"; la ficha se abre al presionar la tarjeta. Los botones internos (Editar, activar/desactivar, borrar) detienen el clic para no abrir la ficha por accidente.
- **Órdenes (Condensada):** se quitó el botón "Ver orden →"; la orden se abre al presionar la tarjeta. Reporte, Duplicar y Borrar detienen el clic.
- **Estado del cliente:** la pastilla "Activo/Inactivo" ahora es un punto de color (verde activo, rojo inactivo) en la tarjeta y en la tabla Lista (ahí con el texto al lado).
- **Dirección del cliente:** si el cliente tiene dirección registrada, el icono 📍 de la tarjeta abre Google Maps con dirección + ciudad + estado. Sin dirección, el icono solo se muestra como antes.
- **Órdenes:** el botón Reporte 📄 ya no tiene fondo blanco: usa el mismo fondo oscuro que Duplicar (#1E293B con borde #334155).
- **Borrar unificado:** todos los botones de borrar de las tarjetas (Clientes, Equipos, Órdenes, Usuarios, Proveedores, Cotizaciones) son ahora el mismo: círculo 44×44, fondo rojo oscuro #7F1D1D, icono 🗑️. En las tablas Lista de Proveedores y Cotizaciones, la versión es de 36×36.
- **Proveedores:** Editar ahora es el botón circular de engrane ⚙️ unificado (44×44, fondo oscuro), en tarjeta y en Lista (36×36). Borrar es el círculo 🗑️.
- **Cotizaciones:** Ver/Imprimir es el círculo 🖨️, Editar es el círculo ⚙️ y Borrar es el círculo 🗑️, en tarjeta (44×44) y en Lista (36×36). El botón → Orden se dejó como estaba.
