# METAS ENVEX — No se pierde nada
Este archivo guarda las metas del proyecto para que nunca se pierdan entre ZIPs.

## Metas ya aplicadas en este ZIP
1. Ventanas finas icon-first: iconos SVG de línea, mínima letra en botones, tooltip al pasar el cursor.
2. Movimiento orgánico sutil: blobs que derivan lento, entrada suave de ventana, halo del botón Guardar que respira.
3. Paso a paso opcional: Todo en una vista / Paso a paso, campos grandes, barra de progreso, paso Resumen.
4. Mini editor de texto: negrita, cursiva, viñetas, lista numerada, enlace, limpiar formato. Sin colores ni tamaños.
5. Previsualizador carta en la orden: a la derecha, páginas Letter en vivo, aviso de qué se pasa a página 2, 3... n.
6. Modo Cómodo / Compacto, modo claro / oscuro, guardado automático simulado, borrador, plantillas.
7. Módulos: Dashboard, Equipos, Órdenes, Clientes, Cotizaciones, Proveedores, Calendario.
8. Assets: logo + 5 avatares de ingenieros + 4 iconos de categoría (ver public/avatars/README-AVATARES.txt).

## Metas que siguen (en orden)
9. Meter las 10 imágenes como archivos PNG en public/avatars/ y public/icons/ con los nombres del mapeo.
10. Conectar Supabase: clientes, equipos, órdenes y cotizaciones con datos reales (hoy son datos de ejemplo).
11. Folios reales: ENV-001, órdenes #248, cotizaciones COT-091 con consecutivos automáticos.
12. Cierre con firma húmeda: orden en Pendiente de cierre hasta subir la foto del reporte firmado.
13. Venta de equipo remanufacturado: cotización tipo Venta, compra a proveedor, entrega, instalación, calibración, capacitación y garantía.
14. Kit COFEPRIS: bitácoras y formatos ligados a cada equipo y orden.
15. PWA y offline: instalar como app, capturar sin señal, sincronizar sola.
16. Notificaciones: preventivos próximos, órdenes vencidas, cotizaciones por vencer.
17. Agente interno primero (buscar equipos/órdenes/clientes con lenguaje natural), después captación web/WhatsApp.

## Reglas de oro
- Un solo ZIP canónico. No extraer dos ZIPs en la misma carpeta: Windows crea copias _1, _2, _3.
- Extraer UNA vez en una carpeta vacía. Si ya existe, borrar o mover lo viejo a una carpeta RESPALDO.
- GitHub: subir archivos descomprimidos, nunca el .zip. Borrar archivos viejos App_*.jsx del repo antes de subir.
- Vercel: Root Directory = ENVEX-React-Vercel-Supabase, Build `npm run build`, Output `dist`, Node 20.x.
