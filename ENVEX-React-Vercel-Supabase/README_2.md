# ENVEX CMMS - COMPLETO HASTA AHORITA
Parte 1 Login bonito + Parte 2 Clientes tarjetas completo, sin cargar ejemplos, con Editar, Desactivar, Ver ficha.
Solo 1 App.jsx, sin App_1.
Usuarios: admin/envex2026, ingeniero1/envex123, kevinserrano/envex123
Vercel: Framework Vite, Install npm install, Build npm run build, Output dist


## Cambios de esta versión
- Órdenes (condensada): sin píldora de prioridad y sin estado rápido. El engrane de editar se reemplazó por el botón "Reporte del servicio". "Ver orden" sigue abriendo la orden.
- Equipos (condensada): el estado operativo y el MP ya no son píldoras de texto; ahora son un puntito de color (el tooltip dice qué significa).
- Ficha de equipo ("Ver ficha"): solo muestra las secciones y campos que tienen información; lo vacío queda oculto.
- Ficha de cliente: las filas de equipos y órdenes recortan el texto con "..." y muestran el texto completo al pasar el cursor, para que el botón "Ver ficha" ya no se desborde.
- Sidebar: el menú Notificaciones ya no tiene botón de nuevo evento. Con la barra expandida ya no aparecen "+ Nuevo equipo" ni "+ Nueva orden"; solo salen los botones redondos cuando la barra está oculta.
- Cuenta: sin el texto "Mi cuenta". "Tus datos" ya tiene botón "Guardar cambios". El rol no se puede modificar desde aquí (solo el admin lo cambia en Usuarios). Nueva opción de foto de perfil con 5 avatares precargados (carpeta public/avatars).
- Dashboard (ingeniero): ya no ve Clientes activos ni Equipos. "Mis órdenes pendientes" muestra solo las pendientes de cerrar y toda la tarjeta abre Órdenes. "Mi progreso" muestra las cerradas del mes y al tocarla abre una ventanita con mes / año / desde que empezaste. Nuevos KPI: Vencidas y Esta semana.
- Calendario (ingeniero): solo puede ver su propio calendario; la opción "Todos" ya no aparece.
- Al iniciar sesión, la primera pantalla que se muestra es el Dashboard.
