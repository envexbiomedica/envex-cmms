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


## Cambios de esta versión
- Cuenta: ya se puede guardar solo la foto de perfil sin que pida el nombre (el nombre se conserva si no se cambia). Cada tarjeta (Tus datos / Cambiar contraseña) muestra su propio mensaje, ya no sale duplicado.
- Órdenes: el botón de informe en la tarjeta condensada ya no tiene texto, es solo el botón 📄 con tooltip "Reporte del servicio".
- Proveedores: pestaña completa (antes era un texto de "viene después"). CRUD con nombre, giro, contacto, teléfono, correo, RFC, ciudad, dirección, notas y estado. Buscador y filtro por giro. Solo admin crea/edita/elimina. Proveedores ya NO aparece dentro de Cotizaciones: son módulos independientes.
- Cotizaciones (nuevo): pestaña 💰 con folio automático (COT-001...), cliente, equipo opcional, conceptos con cantidad y precio, descuento %, IVA %, vigencia en días y estados Borrador / Enviada / Aceptada / Rechazada. Se puede copiar los datos de una orden abierta, ver/imprimir la cotización como PDF (mismo estilo del reporte de servicio) y convertirla en orden con un botón, que la marca como Aceptada.
- Dashboard (admin): nuevo KPI "Cotizaciones pendientes" que abre la pestaña.
- Búsqueda global (Ctrl+K): ahora también encuentra proveedores y cotizaciones.
- IMPORTANTE: antes de usar Cotizaciones, ejecuta SQL-proveedores-cotizaciones-ENVEX.sql en Supabase para crear la tabla cotizaciones. La tabla proveedores ya existe desde antes. Si aún no creas la tabla, la app sigue funcionando, solo que las cotizaciones no se guardarán.


## Correcciones de esta versión
- PERMISO DENEGADO EN COTIZACIONES: el SQL anterior creaba la tabla y la política, pero faltaba el GRANT para el rol anon, por eso Supabase respondía "permission denied for table cotizaciones" al guardar. El archivo SQL-proveedores-cotizaciones-ENVEX.sql ya trae los GRANT y la política con `drop policy if exists`, así que se puede ejecutar varias veces sin error. Ejecútalo de nuevo en Supabase > SQL Editor y las cotizaciones ya se guardan. Si aún así sale el error, la app ahora muestra el mensaje "Sin permiso en la tabla cotizaciones..." en vez del error crudo.
- COTIZACIÓN SIN PROVEEDOR: se quitó el campo Proveedor del formulario, de la tarjeta y de la hoja de impresión de cotización. Proveedores queda como módulo independiente y ya no aparece el botón "Cotizar" en sus tarjetas.
- CONTRASEÑA AL GUARDAR LA FOTO: los dos botones de Cuenta compartían la validación de contraseña, así que al guardar solo la foto podía salir "Las contraseñas no coinciden" si los campos de contraseña tenían algo escrito o guardado. Ahora cada botón hace solo lo suyo: "Guardar cambios" (Tus datos) guarda nombre y foto y nunca valida contraseña; "Guardar cambios de cuenta" guarda solo la contraseña y exige escribirla dos veces igual.


## Correcciones de esta versión
- ID NULO AL DAR DE ALTA: los inserts de Proveedores, Cotizaciones y "Convertir a orden" mandaban solo `{ data }` sin `id`, y la tabla lo exige. Los demás módulos sí mandaban id (clientes, equipos, usuarios...). Ya se manda id generado en los tres (`PRV-...`, `COT-...` y el folio de la orden). Además el SQL trae un `default gen_random_uuid()` para esas tres tablas, como respaldo por si un insert llega sin id.
- COPIAR DATOS DE UNA ORDEN: se quitó el campo del formulario de cotización y su función. La cotización se captura directo.
- FOTO EN LA BARRA LATERAL: la barra expandida tenía las iniciales "AM" escritas a mano y nunca mostraba la foto (la barra colapsada a iconos sí). Ahora la barra expandida muestra tu foto de perfil igual que la colapsada, y al cambiarla en Cuenta se reemplaza en la barra al instante.

### Proveedores y Cotizaciones con vista Condensada / Lista
- Ambas vistas usan la misma interfaz que Clientes, Equipos y Órdenes: toggle **▦ Condensada / ☰ Lista** + botón circular de **＋** (🏭 proveedor, 💰 cotización) en lugar del botón rectangular anterior.
- En modo **Lista** se muestra tabla con contador, paginación de 50 en 50 ("Mostrar más / Mostrar menos") y las mismas acciones de cada tarjeta (Editar, Eliminar; en cotizaciones: Ver / PDF, → Orden).
- En Cotizaciones se eliminó el texto "Cotiza servicios, refacciones o equipo para un cliente. Una cotización aceptada se convierte en orden con un botón."

### Nueva cotización: cliente manual + equipos por cliente + PDF
- En **Cliente** se puede elegir de la lista o **＋ Nuevo cliente...**: al escribir el nombre (teléfono, correo y tipo opcionales) y guardar la cotización, el cliente queda dado de alta en **Clientes** (Activo) y la cotización usa ese cliente.
- Al seleccionar un cliente, el campo **Equipo** solo muestra los equipos ligados a ese cliente (mismo filtro que Órdenes). Al cambiar de cliente, el equipo se limpia. Si no hay cliente elegido, se muestra el aviso "Primero elige el cliente para ver solo sus equipos."
- Al guardar una **cotización nueva**, se abre de inmediato su vista **Ver / Imprimir**, desde donde se genera el PDF con el botón "🖨️ Imprimir / Guardar como PDF". En la vista Lista, el botón es **Ver / PDF**.

### Botones de cerrar y colapsar
- Los botones **X** de cerrar ventanas ahora son círculos perfectos (alto = ancho, `borderRadius: 50%`), con el símbolo centrado con flexbox y colores de la paleta oscura de las ventanas (`#1E293B`, borde `#334155`, texto `#E2E8F0`). Aplica a los modales y a la búsqueda global. Los botones ✕ rojos de eliminar no se tocaron.
- El botón para **colapsar/expandir la barra lateral** (◀ / ▶) ahora centra su símbolo con flexbox y un pequeño ajuste óptico para que el triángulo quede centrado en el círculo.
