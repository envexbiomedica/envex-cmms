
import React, { useMemo, useRef, useState } from "react";

const CLIENTES = [
  { id: 1, nombre: "Hospital General Mexicali", rfc: "HGM880101ABC", contacto: "Dra. Laura Méndez", tel: "(686) 555-0142", correo: "biomedica@hgm.mx", ciudad: "Mexicali" },
  { id: 2, nombre: "Clínica San Rafael", rfc: "CSR900512XYZ", contacto: "Ing. Pedro Soto", tel: "(664) 555-0187", correo: "contacto@sanrafael.mx", ciudad: "Tijuana" },
  { id: 3, nombre: "Dental Plus Ensenada", rfc: "DPE950303QWE", contacto: "Dra. Ana Torres", tel: "(646) 555-0119", correo: "ana@dentalplus.mx", ciudad: "Ensenada" },
];
const EQUIPOS = [
  { id: 1, nombre: "Monitor de signos vitales", marca: "Mindray", modelo: "uMEC12", serie: "SN-884120", cliente: "Hospital General Mexicali", inv: "ENV-001", estado: "Activo", cat: "monitor" },
  { id: 2, nombre: "Autoclave", marca: "Tuttnauer", modelo: "2540M", serie: "SN-221045", cliente: "Clínica San Rafael", inv: "ENV-002", estado: "Activo", cat: "calibracion" },
  { id: 3, nombre: "Unidad dental", marca: "Gnatus", modelo: "S200", serie: "SN-779312", cliente: "Dental Plus Ensenada", inv: "ENV-003", estado: "En reparación", cat: "instalacion" },
];
const ORDENES = [
  { id: 248, cliente: "Hospital General Mexicali", equipo: "Monitor de signos vitales", tipo: "Mantenimiento preventivo", fecha: "2026-12-09", estado: "Programada" },
  { id: 247, cliente: "Clínica San Rafael", equipo: "Autoclave", tipo: "Correctivo", fecha: "2026-12-08", estado: "En curso" },
  { id: 246, cliente: "Dental Plus Ensenada", equipo: "Unidad dental", tipo: "Calibración", fecha: "2026-12-05", estado: "Pendiente de cierre" },
];
const COTIZ = [
  { id: "COT-091", cliente: "Hospital General Mexicali", total: 18450, vigencia: "2026-12-20", estado: "Enviada" },
  { id: "COT-090", cliente: "Clínica San Rafael", total: 8200, vigencia: "2026-12-15", estado: "Aprobada" },
];
const PROV = [
  { id: 1, empresa: "MediEquipos del Noroeste", contacto: "Carlos Ruiz", tel: "(686) 555-0101", esp: "Refacciones" },
  { id: 2, empresa: "BioCalibración México", contacto: "Ing. Fernanda López", tel: "(664) 555-0133", esp: "Calibración" },
];
const LOGO = "/logo.png";
const AVATARES = [
  { id: 1, nombre: "Ing. Kevin Serrano", rol: "Admin", img: "/avatars/ing-1.png" },
  { id: 2, nombre: "Ing. Rodrigo Saavedra", rol: "Servicio", img: "/avatars/ing-2.png" },
  { id: 3, nombre: "Ing. colaboradora", rol: "Servicio", img: "/avatars/ing-3.png" },
  { id: 4, nombre: "Ing. colaboradora", rol: "Servicio", img: "/avatars/ing-4.png" },
  { id: 5, nombre: "Ing. colaborador", rol: "Servicio", img: "/avatars/ing-5.png" },
];
const CAT_ICONS = { monitor: "/icons/cat-monitor.png", calibracion: "/icons/cat-calibracion.png", seguridad: "/icons/cat-seguridad.png", instalacion: "/icons/cat-instalacion.png" };
const ICONS = { equipo: "🧰", cliente: "👥", proveedor: "🏭", evento: "📅", orden: "📋", cotizar: "💲" };
const COLORS = { equipo: "#3ecf8e", cliente: "#9a6bfe", proveedor: "#4ecdc4", evento: "#f26d8d", orden: "#6ea8fe", cotizar: "#f5b942" };
const EVENT_TYPES = ["Visita", "Mantenimiento preventivo", "Calibración", "Capacitación", "Entrega", "Reunión", "Otros"];
const today = () => new Date().toISOString().slice(0, 10);

/* ---------- Paginación carta ---------- */
function buildOrderPages(f) {
  const units = [{ kind: "head" }, { kind: "datos" }];
  const text = (f.descText || "Sin descripción capturada.").trim();
  const lines = text.match(/.{1,72}(\s|$)/g) || [text];
  lines.forEach((l) => units.push({ kind: "line", text: l }));
  units.push({ kind: "concHead" });
  (f.conceptos || []).forEach((c, i) => units.push({ kind: "conc", c, i }));
  units.push({ kind: "total" }, { kind: "firmas" });
  const COST = { head: 3, datos: 3, line: 1, concHead: 1, conc: 1, total: 2, firmas: 4 };
  const CAP = 22, pages = [[]]; let used = 0;
  units.forEach((u) => {
    if (used + COST[u.kind] > CAP && pages[pages.length - 1].length) { pages.push([]); used = 0; }
    pages[pages.length - 1].push(u); used += COST[u.kind];
  });
  return pages;
}
function overflowNote(pages) {
  if (pages.length <= 1) return "Cabe en 1 página carta.";
  const names = { conc: "conceptos", total: "total", firmas: "firmas", line: "descripción", datos: "datos", concHead: "conceptos" };
  const kinds = [...new Set(pages[pages.length - 1].map((u) => u.kind))];
  return "Se pasa a página " + pages.length + ": " + kinds.map((k) => names[k] || k).join(", ") + ".";
}

/* ---------- Mini editor ---------- */
function Editor({ value, onChange }) {
  const ref = useRef(null);
  const cmd = (c, v) => { ref.current?.focus(); document.execCommand(c, false, v || null); onChange(ref.current.innerHTML, ref.current.innerText); };
  return (
    <div>
      <div className="edbar">
        <button type="button" title="Negrita" onClick={() => cmd("bold")}><b>B</b></button>
        <button type="button" title="Cursiva" onClick={() => cmd("italic")}><i>I</i></button>
        <button type="button" title="Viñetas" onClick={() => cmd("insertUnorderedList")}>•≡</button>
        <button type="button" title="Lista numerada" onClick={() => cmd("insertOrderedList")}>1≡</button>
        <button type="button" title="Enlace" onClick={() => { const u = prompt("Enlace:"); if (u) cmd("createLink", u); }}>🔗</button>
        <button type="button" title="Limpiar formato" onClick={() => cmd("removeFormat")}>⌫</button>
        <span className="hint" style={{ marginLeft: "auto", alignSelf: "center" }}>{(value?.text || "").length} / 500</span>
      </div>
      <div ref={ref} className="edarea" contentEditable suppressContentEditableWarning
        data-ph="Describe la falla, síntomas y lo observado en sitio…"
        onInput={(e) => onChange(e.currentTarget.innerHTML, e.currentTarget.innerText)}
        dangerouslySetInnerHTML={{ __html: value?.html || "" }} />
    </div>
  );
}

/* ---------- Ventana ---------- */
function Window({ type, onClose }) {
  const [view, setView] = useState(type === "orden" || type === "equipo" ? "steps" : "all");
  const [step, setStep] = useState(0);
  const [compact, setCompact] = useState(false);
  const [savedAt, setSavedAt] = useState("Guardado hace 2 s");
  const [f, setF] = useState({
    cliente: CLIENTES[0].nombre, equipo: EQUIPOS[0].nombre, tipo: "Mantenimiento preventivo",
    fecha: today(), horaIni: "09:00", horaFin: "12:00", prioridad: "Media", titulo: "",
    nombre: "", marca: "", modelo: "", serie: "", rfc: "", contacto: "", tel: "", correo: "",
    direccion: "", ciudad: "Mexicali", empresa: "", esp: "Refacciones", vigencia: "2026-12-22",
    metodo: "Transferencia", ingeniero: AVATARES[0].nombre,
    desc: { html: "", text: "" }, notas: "",
    conceptos: [{ desc: "Mantenimiento preventivo", cant: 1, precio: 4500 }, { desc: "Kit de refacciones", cant: 1, precio: 2300 }],
  });
  const [showSugg, setShowSugg] = useState(null);
  const [openSec, setOpenSec] = useState(true);
  const set = (k, v) => { setF((p) => ({ ...p, [k]: v })); setSavedAt("Guardando…"); setTimeout(() => setSavedAt("Guardado hace 2 s"), 600); };

  const steps = {
    equipo: ["Cliente y nombre", "Marca y serie", "Inventarios", "Resumen"],
    cliente: ["Nombre y RFC", "Contacto", "Dirección", "Resumen"],
    proveedor: ["Empresa y RFC", "Contacto", "Especialidad", "Resumen"],
    evento: ["Título y tipo", "Fecha y horas", "Cliente y equipo", "Resumen"],
    orden: ["Cliente y equipo", "Servicio", "Descripción", "Resumen"],
    cotizar: ["Cliente y equipo", "Conceptos", "Pago y vigencia", "Resumen"],
  }[type];
  const filled = [f.cliente, f.equipo, f.tipo, f.fecha, f.nombre || f.titulo || f.empresa, f.contacto || f.marca].filter(Boolean).length;
  const reqPct = Math.min(100, Math.round((filled / 6) * 100));
  const pages = useMemo(() => buildOrderPages({ ...f, descText: f.desc.text }), [f]);
  const totalCot = f.conceptos.reduce((s, c) => s + c.cant * c.precio, 0);
  const iva = Math.round(totalCot * 0.16); const granTotal = totalCot + iva;
  const isOrden = type === "orden";
  const showSteps = view === "steps";
  const showStep = (i) => !showSteps || step === i;
  const title = type === "orden" ? "Nueva orden de servicio" : type === "cotizar" ? "Nueva cotización" : type === "equipo" ? "Nuevo equipo" : type === "cliente" ? "Nuevo cliente" : type === "proveedor" ? "Nuevo proveedor" : "Crear evento";

  const applyTemplate = (t) => {
    if (t === "rutina") setF((p) => ({ ...p, titulo: "Visita de rutina", tipo: "Visita", desc: { html: "Revisión general del equipo y verificación de funcionamiento.", text: "Revisión general del equipo y verificación de funcionamiento." } }));
    if (t === "prev") setF((p) => ({ ...p, titulo: "Mantenimiento preventivo programado", tipo: "Mantenimiento preventivo", desc: { html: "<b>Actividades:</b><ul><li>Limpieza y lubricación</li><li>Verificación de parámetros</li><li>Pruebas de seguridad eléctrica</li></ul>", text: "Actividades: limpieza, verificación, pruebas de seguridad." } }));
    if (t === "cal") setF((p) => ({ ...p, titulo: "Calibración anual", tipo: "Calibración", desc: { html: "Calibración con patrones trazables. Entregar certificado.", text: "Calibración con patrones trazables. Entregar certificado." } }));
  };
  const Field = ({ label, icon, children }) => (
    <div className="field"><label>{label}</label><div className={"inp" + (showSteps && !compact ? " big" : "")}><span>{icon}</span>{children}</div></div>
  );
  const summary = (
    <div className="card" style={{ background: "var(--panel2)" }}>
      <h3>Resumen</h3>
      <p>Cliente: {f.cliente}</p><p>Equipo: {f.equipo}</p><p>Tipo: {f.tipo}</p><p>Fecha: {f.fecha} · {f.horaIni}</p>
      <p>Prioridad: {f.prioridad}</p>
      <p>Descripción: <span dangerouslySetInnerHTML={{ __html: f.desc.html || "—" }} /></p>
      {type === "cotizar" && <p><b>Total: ${granTotal.toLocaleString("es-MX")} MXN (IVA incluido)</b></p>}
    </div>
  );

  return (
    <div className="backdrop" onClick={(e) => { if (e.target.className === "backdrop") onClose(); }}>
      <div className="win">
        <div className="winHead">
          <div className="winIco" style={{ background: COLORS[type] + "22", color: COLORS[type] }}>{ICONS[type]}</div>
          <div><small>Nuevo registro</small><h2>{title}</h2></div>
          <div className="viewtog">
            <button className="iconbtn" title="Todo en una vista" onClick={() => setView("all")} style={view === "all" ? { borderColor: "var(--acc)" } : {}}>▦</button>
            <button className="iconbtn" title="Paso a paso" onClick={() => setView("steps")} style={view === "steps" ? { borderColor: "var(--acc)" } : {}}>☰</button>
            <button className="iconbtn" title={compact ? "Modo cómodo" : "Modo compacto"} onClick={() => setCompact(!compact)}>{compact ? "⤢" : "⤡"}</button>
            <button className="iconbtn" title="Cerrar (Esc)" onClick={() => onClose()}>×</button>
          </div>
        </div>
        <div className="wintabs">
          {["equipo", "cliente", "proveedor", "evento", "orden", "cotizar"].map((t) => (
            <button key={t} className={"wtab" + (t === type ? " active" : "")} title={t} onClick={() => { setStep(0); onClose(t); }}>{ICONS[t]}</button>
          ))}
          <span className="hint" style={{ alignSelf: "center", marginLeft: 8 }}>⏎ Guardar · Esc Cerrar · <span style={{ color: "var(--ok)" }}>● {savedAt}</span></span>
        </div>
        <div className="winBody">
          <div className="formcol">
            {showSteps && (
              <div className="steps">
                {steps.map((s, i) => (<React.Fragment key={s}><div className={"stepdot" + (i < step ? " done" : i === step ? " now" : "")} title={s}>{i < step ? "✓" : i + 1}</div>{i < steps.length - 1 && <div className="stepline"><i style={{ width: i < step ? "100%" : "0%" }} /></div>}</React.Fragment>))}
                <span className="hint" style={{ marginLeft: 8 }}>Paso {step + 1} de {steps.length}</span>
              </div>
            )}
            <div className="progress"><i style={{ width: reqPct + "%" }} /></div>
            <p className="hint" style={{ marginTop: -8 }}>{filled} de 6 obligatorios · {reqPct}%</p>
            {type === "orden" && showStep(1) && (
              <div className="templ">
                <button onClick={() => applyTemplate("rutina")}>✦ Visita de rutina</button>
                <button onClick={() => applyTemplate("prev")}>✦ Mantenimiento preventivo</button>
                <button onClick={() => applyTemplate("cal")}>✦ Calibración anual</button>
              </div>
            )}
            {showStep(0) && (
              <div>
                <div style={{ cursor: "pointer" }} onClick={() => setOpenSec(!openSec)}><label style={{ fontSize: 11, color: "var(--mut)", letterSpacing: ".09em" }}>{openSec ? "▾" : "▸"} DATOS GENERALES</label></div>
                {openSec && (<>
                  {type !== "cliente" && type !== "proveedor" && (
                    <Field label="Cliente" icon="👥">
                      <input value={f.cliente} onChange={(e) => { set("cliente", e.target.value); setShowSugg("cliente"); }} onFocus={() => setShowSugg("cliente")} placeholder="Buscar cliente…" />
                    </Field>
                  )}
                  {showSugg === "cliente" && (
                    <div className="sugg">{CLIENTES.map((c) => (<button key={c.id} onClick={() => { set("cliente", c.nombre); setShowSugg(null); }}><span>{c.nombre}</span><span className="hint">{c.ciudad}</span></button>))}</div>
                  )}
                  {(type === "equipo" || type === "orden" || type === "cotizar" || type === "evento") && (
                    <Field label="Equipo" icon="🧰"><select value={f.equipo} onChange={(e) => set("equipo", e.target.value)}>{EQUIPOS.map((e) => <option key={e.id}>{e.nombre}</option>)}</select></Field>
                  )}
                  {type === "cliente" && <Field label="Nombre / Razón social" icon="👥"><input value={f.nombre} onChange={(e) => set("nombre", e.target.value)} placeholder="Nombre del cliente" /></Field>}
                  {type === "proveedor" && <Field label="Empresa" icon="🏭"><input value={f.empresa} onChange={(e) => set("empresa", e.target.value)} placeholder="Nombre del proveedor" /></Field>}
                  {type === "evento" && <Field label="Título del evento" icon="📅"><input value={f.titulo} onChange={(e) => set("titulo", e.target.value)} placeholder="Ej. Mantenimiento preventivo" /></Field>}
                  {type === "orden" && <Field label="Título / motivo" icon="📋"><input value={f.titulo} onChange={(e) => set("titulo", e.target.value)} placeholder="Motivo de la visita" /></Field>}
                </>)}
              </div>
            )}
            {showStep(1) && (
              <div>
                {type === "equipo" && (<div className="row2">
                  <Field label="Marca" icon="🏷️"><input value={f.marca} onChange={(e) => set("marca", e.target.value)} placeholder="Marca" /></Field>
                  <Field label="Modelo" icon="⚙️"><input value={f.modelo} onChange={(e) => set("modelo", e.target.value)} placeholder="Modelo" /></Field>
                  <Field label="Número de serie" icon="🔢"><input value={f.serie} onChange={(e) => set("serie", e.target.value)} placeholder="Serie" /></Field>
                  <Field label="Estado" icon="●"><select value={f.prioridad} onChange={(e) => set("prioridad", e.target.value)}><option>Activo</option><option>En reparación</option><option>Fuera de servicio</option></select></Field>
                </div>)}
                {type === "cliente" && (<div className="row2">
                  <Field label="Contacto" icon="👤"><input value={f.contacto} onChange={(e) => set("contacto", e.target.value)} placeholder="Nombre del contacto" /></Field>
                  <Field label="Teléfono" icon="📞"><input value={f.tel} onChange={(e) => set("tel", e.target.value)} placeholder="(686) 000-0000" /></Field>
                  <Field label="Correo" icon="✉️"><input value={f.correo} onChange={(e) => set("correo", e.target.value)} placeholder="correo@ejemplo.mx" /></Field>
                  <Field label="RFC" icon="🧾"><input value={f.rfc} onChange={(e) => set("rfc", e.target.value)} placeholder="RFC" /></Field>
                  {f.rfc && f.rfc.length < 12 && <p className="err">El RFC suele tener 12–13 caracteres.</p>}
                </div>)}
                {type === "proveedor" && (<div className="row2">
                  <Field label="Contacto" icon="👤"><input value={f.contacto} onChange={(e) => set("contacto", e.target.value)} placeholder="Contacto" /></Field>
                  <Field label="Teléfono" icon="📞"><input value={f.tel} onChange={(e) => set("tel", e.target.value)} placeholder="Teléfono" /></Field>
                  <Field label="Correo" icon="✉️"><input value={f.correo} onChange={(e) => set("correo", e.target.value)} placeholder="Correo" /></Field>
                  <Field label="Especialidad" icon="⭐"><select value={f.esp} onChange={(e) => set("esp", e.target.value)}><option>Refacciones</option><option>Calibración</option><option>Equipos</option><option>Servicio</option></select></Field>
                </div>)}
                {type === "evento" && (<>
                  <Field label="Tipo de evento" icon="●"><select value={f.tipo} onChange={(e) => set("tipo", e.target.value)}>{EVENT_TYPES.map((t) => <option key={t}>{t}</option>)}</select></Field>
                  <div className="row2">
                    <Field label="Fecha" icon="📅"><input type="date" value={f.fecha} onChange={(e) => set("fecha", e.target.value)} /></Field>
                    <Field label="Hora inicio" icon="🕐"><input type="time" value={f.horaIni} onChange={(e) => set("horaIni", e.target.value)} /></Field>
                    <Field label="Hora fin" icon="🕐"><input type="time" value={f.horaFin} onChange={(e) => set("horaFin", e.target.value)} /></Field>
                  </div>
                  <div className="field"><label>Para (ingeniero)</label><div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                    {AVATARES.map((a) => (<button key={a.id} type="button" title={a.nombre + " · " + a.rol} onClick={() => set("ingeniero", a.nombre)} style={{ border: f.ingeniero === a.nombre ? "2px solid var(--acc)" : "1px solid var(--line)", borderRadius: 16, padding: 6, background: "var(--panel2)", cursor: "pointer" }}>
                      <img src={a.img} alt={a.nombre} style={{ width: 58, height: 58, borderRadius: 12, objectFit: "cover", display: "block" }} onError={(e) => { e.currentTarget.style.display = "none"; }} />
                      <span style={{ fontSize: 10, color: "var(--mut)" }}>{a.nombre.split(" ")[1]}</span></button>))}
                  </div></div>
                </>)}
                {type === "orden" && (<>
                  <Field label="Tipo de servicio" icon="🛠️"><select value={f.tipo} onChange={(e) => set("tipo", e.target.value)}><option>Mantenimiento preventivo</option><option>Correctivo</option><option>Calibración</option><option>Capacitación</option><option>Instalación</option></select></Field>
                  <div className="row2">
                    <Field label="Fecha programada" icon="📅"><input type="date" value={f.fecha} onChange={(e) => set("fecha", e.target.value)} /></Field>
                    <Field label="Prioridad" icon="🚦"><select value={f.prioridad} onChange={(e) => set("prioridad", e.target.value)}><option>Alta</option><option>Media</option><option>Baja</option></select></Field>
                  </div>
                </>)}
                {type === "cotizar" && (<>
                  <div className="row2">
                    <Field label="Método de pago" icon="💳"><select value={f.metodo} onChange={(e) => set("metodo", e.target.value)}><option>Transferencia</option><option>Cheque</option><option>Efectivo</option></select></Field>
                    <Field label="Vigencia (15 días)" icon="📅"><input type="date" value={f.vigencia} onChange={(e) => set("vigencia", e.target.value)} /></Field>
                  </div>
                  {f.conceptos.map((c, i) => (
                    <div className="row2" key={i}>
                      <Field label={"Concepto " + (i + 1)} icon="📦"><input value={c.desc} onChange={(e) => setF((p) => ({ ...p, conceptos: p.conceptos.map((x, j) => j === i ? { ...x, desc: e.target.value } : x) }))} /></Field>
                      <div className="row2">
                        <Field label="Cant." icon="#"><input type="number" value={c.cant} onChange={(e) => setF((p) => ({ ...p, conceptos: p.conceptos.map((x, j) => j === i ? { ...x, cant: +e.target.value } : x) }))} /></Field>
                        <Field label="P/U" icon="$"><input type="number" value={c.precio} onChange={(e) => setF((p) => ({ ...p, conceptos: p.conceptos.map((x, j) => j === i ? { ...x, precio: +e.target.value } : x) }))} /></Field>
                      </div>
                    </div>
                  ))}
                  <button className="chip" onClick={() => setF((p) => ({ ...p, conceptos: [...p.conceptos, { desc: "", cant: 1, precio: 0 }] }))}>+ Agregar concepto</button>
                  <p style={{ fontSize: 14 }}>Subtotal ${totalCot.toLocaleString("es-MX")} · IVA ${iva.toLocaleString("es-MX")} · <b>Total ${granTotal.toLocaleString("es-MX")} MXN</b></p>
                </>)}
              </div>
            )}
            {showStep(2) && (
              <div>
                {type === "equipo" && (<div className="row2">
                  <Field label="Inventario ENVEX" icon="🔢"><input placeholder="ENV-000" /></Field>
                  <Field label="Inventario del cliente" icon="🔢"><input placeholder="Inv. cliente" /></Field>
                  <Field label="Ubicación / Área" icon="📍"><input placeholder="Ej. UCI, Quirófano 2" /></Field>
                  <Field label="Próximo preventivo" icon="📅"><input type="date" /></Field>
                </div>)}
                {type === "cliente" && (<div className="row2">
                  <Field label="Dirección" icon="📍"><input value={f.direccion} onChange={(e) => set("direccion", e.target.value)} placeholder="Calle, número, colonia" /></Field>
                  <Field label="Ciudad" icon="🌎"><select value={f.ciudad} onChange={(e) => set("ciudad", e.target.value)}><option>Mexicali</option><option>Tijuana</option><option>Ensenada</option><option>Rosarito</option><option>Tecate</option><option>San Luis Río Colorado</option></select></Field>
                </div>)}
                {(type === "proveedor" || type === "evento") && (
                  <div className="field"><label>Notas</label><Editor value={{ html: f.notas, text: f.notas }} onChange={(html, text) => set("notas", html)} /></div>
                )}
                {(type === "orden" || type === "cotizar") && (
                  <div className="field"><label>Descripción / Problema · Editor con formato</label><Editor value={f.desc} onChange={(html, text) => set("desc", { html, text })} /></div>
                )}
              </div>
            )}
            {showStep(3) && summary}
          </div>
          {isOrden && (
            <div className="prevcol">
              <div className="pageTag">👁 Previsualizador · Carta (Letter) · {pages.length} página{pages.length > 1 ? "s" : ""}</div>
              <p className="overflow">{overflowNote(pages)}</p>
              {pages.map((pg, pi) => (
                <div className="carta" key={pi}>
                  <h4>ENVEX BIOMÉDICA</h4><div className="meta">Innovación biomédica para salvar vidas · Orden de servicio #248</div><hr />
                  {pg.map((u, ui) => {
                    if (u.kind === "head") return <div key={ui}><div className="lbl">Orden de servicio</div><b style={{ fontSize: 13 }}>{f.titulo || "Mantenimiento preventivo"}</b></div>;
                    if (u.kind === "datos") return <div key={ui} style={{ marginTop: 6 }}><div className="lbl">Cliente</div>{f.cliente}<br /><div className="lbl" style={{ marginTop: 5 }}>Equipo</div>{f.equipo} · {f.tipo}<br /><div className="lbl" style={{ marginTop: 5 }}>Fecha</div>{f.fecha} · Prioridad {f.prioridad}</div>;
                    if (u.kind === "line") return <div key={ui} style={{ fontSize: 11 }}>{u.text}</div>;
                    if (u.kind === "concHead") return <div key={ui} style={{ marginTop: 6 }}><div className="lbl">Conceptos</div></div>;
                    if (u.kind === "conc") return <div key={ui} style={{ display: "flex", justifyContent: "space-between" }}><span>{u.c.desc}</span><span>{u.c.cant} × ${u.c.precio.toLocaleString("es-MX")}</span></div>;
                    if (u.kind === "total") return <div key={ui} style={{ marginTop: 6, textAlign: "right" }}><b>Total ${granTotal.toLocaleString("es-MX")} MXN</b></div>;
                    if (u.kind === "firmas") return <div key={ui} className="sig"><div>Ingeniero<br />Firma</div><div>Cliente<br />Firma</div></div>;
                    return null;
                  })}
                  <div style={{ position: "absolute", bottom: 8, left: 22, fontSize: 9, color: "#999" }}>Página {pi + 1} de {pages.length}</div>
                </div>
              ))}
              <p className="hint">Se actualiza mientras escribes. Si algo se pasa a la página 2, recorta la descripción o mueve conceptos.</p>
            </div>
          )}
        </div>
        <div className="winFoot">
          <button className="iconbtn" title="Cancelar" onClick={() => onClose()}>×</button>
          <button className="iconbtn" title="Guardar borrador">💾</button>
          <div className="sp" />
          {showSteps && step > 0 && <button className="iconbtn" title="Anterior" onClick={() => setStep(step - 1)}>←</button>}
          {showSteps && step < steps.length - 1 && <button className="iconbtn primary" title="Siguiente" onClick={() => setStep(step + 1)}>→</button>}
          {(!showSteps || step === steps.length - 1) && <button className="iconbtn primary" title="Guardar" onClick={() => { alert("Guardado (vista previa). En la app real se guarda en Supabase."); }}>✓</button>}
        </div>
        <div className="legend"><span>✓ Guardar</span><span>💾 Borrador</span><span>→ Siguiente</span><span>← Anterior</span><span>✦ Plantilla</span><span>👁 Vista previa</span></div>
      </div>
    </div>
  );
}

/* ---------- App ---------- */
export default function App() {
  const [view, setView] = useState("dashboard");
  const [modal, setModal] = useState(null);
  const [dark, setDark] = useState(true);
  const [q, setQ] = useState("");
  React.useEffect(() => { document.body.classList.toggle("light", !dark); }, [dark]);
  const open = (t) => setModal(t);
  const close = (next) => setModal(next || null);
  const nav = [
    ["dashboard", "🏠", "Dashboard"], ["equipos", "🧰", "Equipos"], ["ordenes", "📋", "Órdenes"],
    ["clientes", "👥", "Clientes"], ["cotizaciones", "💲", "Cotizaciones"], ["proveedores", "🏭", "Proveedores"], ["calendario", "📅", "Calendario"],
  ];
  const filteredEquipos = EQUIPOS.filter((e) => (e.nombre + e.cliente).toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="app">
      <div className="blobs"><div className="blob a" /><div className="blob b" /></div>
      <aside className="side">
        <div className="logo"><img src={LOGO} alt="ENVEX BIOMÉDICA" style={{ width: 168, display: "block" }} onError={(e) => { e.currentTarget.style.display = "none"; }} /><small>Innovación biomédica para salvar vidas</small></div>
        {nav.map(([k, ic, label]) => (<button key={k} className={"navbtn" + (view === k ? " active" : "")} onClick={() => setView(k)}><span className="ic">{ic}</span>{label}</button>))}
        <div style={{ marginTop: "auto" }}>
          <button className="navbtn" onClick={() => setDark(!dark)}><span className="ic">{dark ? "🌙" : "☀️"}</span>{dark ? "Modo claro" : "Modo oscuro"}</button>
          <div className="card" style={{ marginTop: 10 }}><p style={{ margin: 0, display: "flex", gap: 10, alignItems: "center" }}><img src="/avatars/ing-1.png" alt="" style={{ width: 40, height: 40, borderRadius: 12, objectFit: "cover" }} onError={(e) => { e.currentTarget.style.display = "none"; }} /><span><b>Kevin Serrano</b><br /><span className="hint">Admin</span></span></p></div>
        </div>
      </aside>
      <main className="main">
        <div className="top">
          <div><h1>{view === "dashboard" ? "Dashboard" : nav.find((n) => n[0] === view)?.[2]}</h1><p>Tu agenda de servicio, clara y al día.</p></div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <div className="inp" style={{ width: 230 }}><span>🔍</span><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar…" /></div>
            <button className="iconbtn" title="Notificaciones">🔔</button>
            <button className="iconbtn" title="Nuevo" onClick={() => open("orden")}>＋</button>
          </div>
        </div>
        {view === "dashboard" && (<>
          <div className="kpis">
            <div className="kpi"><span>Órdenes hoy</span><b>4</b><span>2 programadas · 1 en curso</span></div>
            <div className="kpi"><span>Equipos activos</span><b>128</b><span>Universo de equipos</span></div>
            <div className="kpi"><span>Preventivos este mes</span><b>18</b><span>3 vencidos</span></div>
            <div className="kpi"><span>Cotizaciones abiertas</span><b>6</b><span>$86,400 MXN</span></div>
          </div>
          <div className="card"><h3>Próximos eventos</h3>
            <p>📅 09 dic · Mantenimiento preventivo · Hospital General Mexicali</p>
            <p>📅 10 dic · Calibración · Clínica San Rafael</p>
            <p>📅 11 dic · Capacitación · Dental Plus Ensenada</p>
          </div>
        </>)}
        {view === "equipos" && (<div className="card"><div style={{ display: "flex", justifyContent: "space-between" }}><h3>Universo de Equipos · {filteredEquipos.length} en total</h3><button className="chip" onClick={() => open("equipo")}>+ Nuevo equipo</button></div>
          <table><thead><tr><th>Equipo</th><th>Cliente</th><th>Inventario</th><th>Estado</th></tr></thead><tbody>{filteredEquipos.map((e) => <tr key={e.id}><td><span style={{ display: "flex", gap: 10, alignItems: "center" }}><img src={CAT_ICONS[e.cat] || CAT_ICONS.monitor} alt="" style={{ width: 34, height: 34, borderRadius: 10, objectFit: "cover" }} onError={(ev) => { ev.currentTarget.style.display = "none"; }} /><span><b>{e.nombre}</b><br /><span className="hint">{e.marca} {e.modelo} · {e.serie}</span></span></span></td><td>{e.cliente}</td><td>{e.inv}</td><td>{e.estado}</td></tr>)}</tbody></table></div>)}
        {view === "ordenes" && (<div className="card"><div style={{ display: "flex", justifyContent: "space-between" }}><h3>Órdenes de servicio</h3><button className="chip" onClick={() => open("orden")}>+ Nueva orden</button></div>
          <table><thead><tr><th>#</th><th>Cliente / Equipo</th><th>Tipo</th><th>Fecha</th><th>Estado</th></tr></thead><tbody>{ORDENES.map((o) => <tr key={o.id}><td>#{o.id}</td><td><b>{o.cliente}</b><br /><span className="hint">{o.equipo}</span></td><td>{o.tipo}</td><td>{o.fecha}</td><td>{o.estado}</td></tr>)}</tbody></table></div>)}
        {view === "clientes" && (<div className="card"><div style={{ display: "flex", justifyContent: "space-between" }}><h3>Clientes</h3><button className="chip" onClick={() => open("cliente")}>+ Nuevo cliente</button></div>
          <table><thead><tr><th>Cliente</th><th>RFC</th><th>Contacto</th><th>Ciudad</th></tr></thead><tbody>{CLIENTES.map((c) => <tr key={c.id}><td><b>{c.nombre}</b></td><td>{c.rfc}</td><td>{c.contacto}<br /><span className="hint">{c.tel}</span></td><td>{c.ciudad}</td></tr>)}</tbody></table></div>)}
        {view === "cotizaciones" && (<div className="card"><div style={{ display: "flex", justifyContent: "space-between" }}><h3>Cotizaciones</h3><button className="chip" onClick={() => open("cotizar")}>+ Nueva cotización</button></div>
          <table><thead><tr><th>Folio</th><th>Cliente</th><th>Total</th><th>Vigencia</th><th>Estado</th></tr></thead><tbody>{COTIZ.map((c) => <tr key={c.id}><td>{c.id}</td><td>{c.cliente}</td><td>${c.total.toLocaleString("es-MX")}</td><td>{c.vigencia}</td><td>{c.estado}</td></tr>)}</tbody></table></div>)}
        {view === "proveedores" && (<div className="card"><div style={{ display: "flex", justifyContent: "space-between" }}><h3>Proveedores</h3><button className="chip" onClick={() => open("proveedor")}>+ Nuevo proveedor</button></div>
          <table><thead><tr><th>Empresa</th><th>Contacto</th><th>Especialidad</th></tr></thead><tbody>{PROV.map((p) => <tr key={p.id}><td><b>{p.empresa}</b></td><td>{p.contacto}<br /><span className="hint">{p.tel}</span></td><td>{p.esp}</td></tr>)}</tbody></table></div>)}
        {view === "calendario" && (<div className="card"><div style={{ display: "flex", justifyContent: "space-between" }}><h3>Calendario · Diciembre 2026</h3><button className="chip" onClick={() => open("evento")}>+ Nuevo evento</button></div>
          <div className="grid" style={{ marginTop: 12 }}>{["Lun 8", "Mar 9", "Mié 10", "Jue 11", "Vie 12"].map((d, i) => (<div className="card" key={d} style={{ background: "var(--panel2)" }}><b>{d}</b><p>{["Correctivo · Autoclave", "Preventivo · Monitor", "Calibración · Autoclave", "Capacitación · Dental", "Entrega · Hospital"][i]}</p></div>))}</div>
          <p className="hint" style={{ marginTop: 12 }}>Tipos: ● Visita ● Mantenimiento ● Calibración ● Capacitación ● Entrega ● Reunión ● Otros</p></div>)}
        <button className="fab" onClick={() => open(view === "ordenes" ? "orden" : view === "equipos" ? "equipo" : view === "clientes" ? "cliente" : view === "cotizaciones" ? "cotizar" : view === "proveedores" ? "proveedor" : view === "calendario" ? "evento" : "orden")} title="Crear">+</button>
      </main>
      {modal && <Window type={modal} onClose={close} />}
    </div>
  );
}
