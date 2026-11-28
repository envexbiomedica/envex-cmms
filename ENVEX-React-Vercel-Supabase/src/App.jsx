import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
const supabase = createClient('https://inwvfvolpgdhihivhtor.supabase.co', 'sb_publishable_hX8XG_Jmb6PhD15MEGxyIg_NgqvR_it');
const USERS = [
  { u: 'admin', p: 'envex2026', n: 'Administrador Maestro', r: 'admin' },
  { u: 'ingeniero1', p: 'envex123', n: 'Ing. Rodrigo Saavedra Jacobo', r: 'ingeniero' },
  { u: 'kevinserrano', p: 'envex123', n: 'Ing. Kevin de Jesus Serrano', r: 'ingeniero' },
];
const EJEMPLOS = [
  { name: 'Tomalab Laboratorio clinico - Zona Centro', type: 'Laboratorio', city: 'Mexicali', state: 'Baja California', contactName: 'Irvin Argueta Cota', phone: '6862741565', email: '', rfc: '', status: 'Activo' },
  { name: 'Hospital General San Rafael', type: 'Hospital', city: 'Mexicali', state: 'Baja California', contactName: 'Dra. Maria Lopez', phone: '6865550101', email: 'contacto@sanrafael.local', rfc: 'HGS880101ABC', status: 'Activo' },
  { name: 'Clinica Santa Fe', type: 'Clinica', city: 'Tijuana', state: 'Baja California', contactName: 'Dr. Carlos Mendez', phone: '6645550102', email: 'info@santafe.local', rfc: '', status: 'Activo' },
  { name: 'Laboratorio Diagnostico del Valle', type: 'Laboratorio', city: 'Mexicali', state: 'Baja California', contactName: 'Ing. Ana Torres', phone: '6865550103', email: '', rfc: '', status: 'Activo' },
  { name: 'Gabinete de Rayos X Centro', type: 'Gabinete de Rayos X', city: 'Ensenada', state: 'Baja California', contactName: 'Lic. Jorge Ruiz', phone: '6465550104', email: '', rfc: '', status: 'Activo' },
];
export default function App() {
  const [yo, setYo] = useState(null);
  const [u, setU] = useState(''); const [p, setP] = useState(''); const [msg, setMsg] = useState(''); const [saludo, setSaludo] = useState('Buenas noches');
  const [vista, setVista] = useState('clientes');
  const [clientes, setClientes] = useState([]); const [equipos, setEquipos] = useState([]); const [cMsg, setCMsg] = useState('');
  const [filtro, setFiltro] = useState(''); const [fTipoFiltro, setFTipoFiltro] = useState('Todos'); const [fEstadoFiltro, setFEstadoFiltro] = useState('Todos');
  const [showNuevo, setShowNuevo] = useState(false); const [editandoId, setEditandoId] = useState(null); const [verFicha, setVerFicha] = useState(null);
  const [fNombre, setFNombre] = useState(''); const [fTipo, setFTipo] = useState('Hospital'); const [fRFC, setFRFC] = useState(''); const [fEstado, setFEstado] = useState('Activo');
  const [fContacto, setFContacto] = useState(''); const [fTel, setFTel] = useState(''); const [fCorreo, setFCorreo] = useState('');
  const [fDir, setFDir] = useState(''); const [fCiudad, setFCiudad] = useState(''); const [fEstadoUb, setFEstadoUb] = useState(''); const [fNotas, setFNotas] = useState('');
  useEffect(() => { let h = new Date().getHours(); setSaludo(h >= 5 && h < 12 ? 'Buenos dias' : h >= 12 && h < 20 ? 'Buenas tardes' : 'Buenas noches'); }, []);
  const cargar = async () => {
    let c = await supabase.from('clientes').select('*').order('created_at', { ascending: false }); if (c.data) setClientes(c.data);
    let e = await supabase.from('equipos').select('*').order('created_at', { ascending: false }); if (e.data) setEquipos(e.data);
  };
  useEffect(() => { if (yo) cargar(); }, [yo]);
  const login = () => { let f = USERS.find(x => x.u === u.trim() && x.p === p.trim()); if (!f) { setMsg('Usuario o contrasena incorrectos'); return; } setYo(f); };
  const abrirNuevo = () => { if (yo.r !== 'admin') { setCMsg('Solo admin puede crear clientes'); return; } setEditandoId(null); setFNombre(''); setFTipo('Hospital'); setFRFC(''); setFEstado('Activo'); setFContacto(''); setFTel(''); setFCorreo(''); setFDir(''); setFCiudad(''); setFEstadoUb(''); setFNotas(''); setShowNuevo(true); };
  const abrirEditar = (x) => { if (yo.r !== 'admin') { setCMsg('Solo admin puede editar clientes'); return; } let d = x.data || {}; setEditandoId(x.id); setFNombre(d.name || ''); setFTipo(d.type || 'Hospital'); setFRFC(d.rfc || ''); setFEstado(d.status || 'Activo'); setFContacto(d.contactName || ''); setFTel(d.phone || ''); setFCorreo(d.email || ''); setFDir(d.address || ''); setFCiudad(d.city || ''); setFEstadoUb(d.state || ''); setFNotas(d.notes || ''); setShowNuevo(true); };
  const guardarCliente = async () => {
    if (!fNombre.trim() || !fContacto.trim()) { setCMsg('Nombre del cliente y Nombre del contacto son obligatorios'); return; }
    if (editandoId) {
      let old = clientes.find(c => c.id === editandoId)?.data || {};
      let data = { ...old, name: fNombre, type: fTipo, rfc: fRFC, status: fEstado, contactName: fContacto, phone: fTel, email: fCorreo, address: fDir, city: fCiudad, state: fEstadoUb, notes: fNotas };
      let r = await supabase.from('clientes').update({ data }).eq('id', editandoId);
      if (r.error) { setCMsg(r.error.message); return; }
      setCMsg('Cliente actualizado'); setEditandoId(null); setShowNuevo(false); cargar(); return;
    }
    let id = 'CLI-' + String(Date.now()).slice(-3);
    let data = { clientId: id, name: fNombre, type: fTipo, rfc: fRFC, status: fEstado, contactName: fContacto, phone: fTel, email: fCorreo, address: fDir, city: fCiudad, state: fEstadoUb, notes: fNotas };
    let r = await supabase.from('clientes').insert([{ id, data }]);
    if (r.error) { setCMsg(r.error.message); return; }
    setCMsg('Cliente guardado, todos lo ven'); setShowNuevo(false); cargar();
  };
  const cargarEjemplos = async () => {
    if (yo.r !== 'admin') { setCMsg('Solo admin'); return; }
    for (let i = 0; i < EJEMPLOS.length; i++) {
      let e = EJEMPLOS[i];
      let id = 'CLI-00' + (i + 1);
      let exists = clientes.find(c => (c.data?.name || '') === e.name);
      if (exists) continue;
      let data = { clientId: id, name: e.name, type: e.type, rfc: e.rfc, status: e.status, contactName: e.contactName, phone: e.phone, email: e.email, address: '', city: e.city, state: e.state, notes: '' };
      await supabase.from('clientes').insert([{ id, data }]);
    }
    setCMsg('Ejemplos cargados'); cargar();
  };
  const toggleActivo = async (x) => { if (yo.r !== 'admin') { setCMsg('Solo admin puede desactivar'); return; } let d = { ...(x.data || {}) }; d.status = d.status === 'Activo' ? 'Inactivo' : 'Activo'; let r = await supabase.from('clientes').update({ data: d }).eq('id', x.id); if (!r.error) cargar(); };
  if (!yo) return (<div className="login-bg"><div className="card"><div className="top"><img src="/logo.png" /><div className="saludo">{saludo}</div><svg className="wave" viewBox="0 0 400 48" preserveAspectRatio="none"><path d="M0,28 C60,8 120,44 200,26 C280,8 340,38 400,20 L400,48 L0,48 Z" fill="#dbeafe" /><path d="M0,36 C80,20 160,44 240,30 C320,16 360,36 400,28 L400,48 L0,48 Z" fill="#eef4ff" /></svg></div><div className="bottom"><h2>LOGIN</h2><div className="field"><span className="icon">U</span><input placeholder="Username" value={u} onChange={e => setU(e.target.value)} /></div><div className="field"><span className="icon">L</span><input placeholder="Password" type="password" value={p} onChange={e => setP(e.target.value)} /></div><button className="btn-login" onClick={login}>INICIAR SESION</button><p style={{ textAlign: 'center', color: '#dc2626', minHeight: 18 }}>{msg}</p></div></div></div>);
  const filtrados = clientes.filter(x => { let d = x.data || {}; let txt = (d.name + ' ' + (d.city || '') + ' ' + (d.contactName || '') + ' ' + (d.rfc || '')).toLowerCase(); if (filtro && !txt.includes(filtro.toLowerCase())) return false; if (fTipoFiltro !== 'Todos' && d.type !== fTipoFiltro) return false; if (fEstadoFiltro !== 'Todos' && (d.status || 'Activo') !== fEstadoFiltro) return false; return true; });
  const iniciales = (n) => { let parts = (n || '').trim().split(' '); return ((parts[0]?.[0] || 'T') + (parts[1]?.[0] || 'L')).toUpperCase(); };
  const inputStyle = { width: '100%', padding: '13px 14px', borderRadius: 12, border: '1px solid #1e3a5f', background: '#0a1f3a', color: '#fff', outline: 'none' };
  const labelStyle = { fontSize: 11, fontWeight: 800, letterSpacing: 1, color: '#94a3b8', marginBottom: 6, display: 'block' };
  const sideItem = (active) => ({ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', textAlign: 'left', background: active ? '#2563eb' : 'transparent', color: active ? '#fff' : '#0f172a', border: 0, padding: '10px 12px', borderRadius: 10, cursor: 'pointer', fontWeight: active ? 700 : 500, fontSize: 14 });
  const badgeSide = (active) => ({ background: active ? '#fff' : '#e2e8f0', color: '#0f172a', padding: '2px 8px', borderRadius: 99, fontSize: 12, fontWeight: 700 });
  return (<div style={{ display: 'flex', minHeight: '100vh', background: '#0B1220', color: '#fff', fontFamily: 'Inter,system-ui' }}>
    <div style={{ width: 280, background: '#F8FAFC', color: '#0f172a', padding: '18px 14px 14px', flexShrink: 0, display: 'flex', flexDirection: 'column', borderRight: '1px solid #e2e8f0' }}>
      <div style={{ textAlign: 'center', padding: '6px 0 10px' }}><img src="/logo.png" style={{ width: 128, height: 'auto', objectFit: 'contain' }} /></div>
      <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 14, padding: 12, margin: '6px 0 14px', display: 'flex', gap: 10, alignItems: 'center' }}>
        <div style={{ width: 48, height: 48, borderRadius: 99, background: '#0B4DA6', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 16, flexShrink: 0 }}>AM</div>
        <div style={{ flex: 1 }}><b style={{ fontSize: 13, lineHeight: 1.2, display: 'block' }}>{yo.n}</b><span style={{ fontSize: 11, color: '#2563eb', fontWeight: 700 }}>Administrador / Maestro</span><button onClick={() => setYo(null)} style={{ display: 'block', width: '100%', marginTop: 8, background: '#fff', color: '#0f172a', border: '1px solid #e2e8f0', padding: '7px', borderRadius: 99, fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>Cerrar sesión</button></div>
      </div>
      <div style={{ fontSize: 11, letterSpacing: 1, color: '#475569', fontWeight: 700, padding: '0 6px 10px' }}>ENVEX BIOMÉDICA · CMMS</div>
      <div style={{ fontSize: 11, letterSpacing: 1.5, fontWeight: 800, color: '#0f172a', padding: '4px 6px 8px' }}>GESTIÓN</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <button onClick={() => setVista('equipos')} style={sideItem(vista === 'equipos')}>Inventario <span style={badgeSide(vista === 'equipos')}>{equipos.length}</span></button>
        <button onClick={() => setVista('clientes')} style={sideItem(vista === 'clientes')}>Clientes <span style={badgeSide(vista === 'clientes')}>{clientes.length}</span></button>
        <button onClick={() => setVista('ordenes')} style={sideItem(vista === 'ordenes')}>Órdenes de Servicio <span style={badgeSide(vista === 'ordenes')}>1</span></button>
        <button onClick={() => setVista('proveedores')} style={sideItem(vista === 'proveedores')}>Proveedores <span style={badgeSide(vista === 'proveedores')}>0</span></button>
      </div>
      <div style={{ fontSize: 11, letterSpacing: 1.5, fontWeight: 800, padding: '18px 6px 8px' }}>CONFIGURACIÓN</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <button style={sideItem(false)}>Usuarios <span style={badgeSide(false)}>3</span></button>
        <button style={sideItem(false)}>Respaldo / Restaurar</button>
        <button style={sideItem(false)}>Conexión Supabase / Netlify</button>
        <button style={sideItem(false)}>Cuenta</button>
        <button style={sideItem(false)}>¿Qué pide la OMS?</button>
      </div>
      <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 8, paddingTop: 16 }}>
        <button onClick={abrirNuevo} style={{ width: '100%', background: '#7AA8E6', color: '#fff', border: 0, padding: '12px', borderRadius: 99, fontWeight: 700, cursor: 'pointer' }}>+ Nuevo equipo</button>
        <button style={{ width: '100%', background: '#1E40AF', color: '#fff', border: 0, padding: '12px', borderRadius: 99, fontWeight: 700, cursor: 'pointer' }}>+ Nueva orden</button>
      </div>
    </div>
    <div style={{ flex: 1, padding: '24px 28px 0', background: '#0B1220' }}>
      {vista === 'clientes' && (<>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
          <div><h1 style={{ margin: 0, fontSize: 22, display: 'flex', gap: 8, alignItems: 'center' }}><span>👥</span> Clientes</h1><p style={{ color: '#94a3b8', margin: '6px 0 16px', fontSize: 14 }}>Cada cliente tiene sus equipos asignados. Desactivar un cliente conserva su historial.</p></div>
          <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}><button onClick={cargarEjemplos} style={{ width: 'auto', background: '#13233A', color: '#fff', border: '1px solid #1e3a5f', padding: '10px 16px', borderRadius: 99, fontWeight: 600, cursor: 'pointer', fontSize: 13 }}>Cargar 5 clientes de ejemplo</button><button onClick={abrirNuevo} style={{ width: 'auto', background: '#7AA8E6', color: '#fff', border: 0, padding: '10px 16px', borderRadius: 99, fontWeight: 700, cursor: 'pointer', fontSize: 13 }}>+ Nuevo cliente</button></div>
        </div>
        <div style={{ background: '#13233A', border: '1px solid #1e3a5f', borderRadius: 16, padding: 16, display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 12, marginBottom: 14 }}>
          <div><label style={labelStyle}>BUSCAR CLIENTE</label><input placeholder="Nombre, empresa, ciudad, contacto, RFC..." value={filtro} onChange={e => setFiltro(e.target.value)} style={{ ...inputStyle, paddingLeft: 36, backgroundImage: 'none' }} /></div>
          <div><label style={labelStyle}>TIPO</label><select value={fTipoFiltro} onChange={e => setFTipoFiltro(e.target.value)} style={inputStyle}><option>Todos</option><option>Hospital</option><option>Clinica</option><option>Laboratorio</option><option>Consultorio</option><option>Gabinete de Rayos X</option><option>Spa</option></select></div>
          <div><label style={labelStyle}>ESTADO</label><select value={fEstadoFiltro} onChange={e => setFEstadoFiltro(e.target.value)} style={inputStyle}><option>Todos</option><option>Activo</option><option>Inactivo</option></select></div>
        </div>
        <p style={{ fontSize: 13 }}><b>{filtrados.length}</b> clientes coinciden con los filtros. <span style={{ color: '#fca5a5' }}>{cMsg}</span></p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(360px,1fr))', gap: 14 }}>
          {filtrados.map(x => { let d = x.data || {}; let eq = equipos.filter(e => (e.data?.clientId || '') === (d.clientId || '')); let enServ = eq.filter(e => (e.data?.status || 'Funcionando') === 'Funcionando').length; return (
            <div key={x.id} style={{ background: '#13233A', border: '1px solid #1e3a5f', borderRadius: 18, padding: 16 }}>
              <div style={{ display: 'flex', gap: 12 }}><div style={{ width: 52, height: 52, borderRadius: 99, background: '#16A34A', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 18, flexShrink: 0 }}>{iniciales(d.name)}</div><div style={{ flex: 1 }}><div style={{ fontSize: 11, color: '#94a3b8', letterSpacing: 1 }}>{d.clientId}</div><b style={{ fontSize: 15, lineHeight: 1.3, display: 'block' }}>{d.name}</b></div><span style={{ background: d.status === 'Activo' ? '#DCFCE7' : '#FEE2E2', color: d.status === 'Activo' ? '#166534' : '#991b1b', padding: '4px 10px', borderRadius: 99, fontSize: 12, height: 22, fontWeight: 700 }}>● {d.status || 'Activo'}</span></div>
              <div style={{ display: 'flex', gap: 8, margin: '12px 0', fontSize: 12, alignItems: 'center' }}><span style={{ background: '#1E293B', padding: '4px 10px', borderRadius: 99 }}>🏥 {d.type}</span><span style={{ color: '#cbd5e1' }}>📍 {d.city || ''}{d.state ? ', ' + d.state : ''}</span></div>
              <div style={{ fontSize: 13 }}><b>{d.contactName}</b><br /><span style={{ color: '#94a3b8' }}>📞 {d.phone || '-'} · ✉️ {d.email || '—'}</span><br /><span style={{ color: '#94a3b8', fontSize: 12 }}>RFC: {d.rfc || '—'} · Alta: {new Date(x.created_at || Date.now()).toLocaleDateString('es-MX', { day: '2-digit', month: 'short', year: 'numeric' })}</span></div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 8, margin: '14px 0' }}><div style={{ background: '#0F172A', borderRadius: 12, padding: '8px', textAlign: 'center' }}><b>1</b><br /><span style={{ fontSize: 10, color: '#94a3b8' }}>🛠️ EQUIPOS</span></div><div style={{ background: '#0F172A', borderRadius: 12, padding: '8px', textAlign: 'center' }}><b>1</b><br /><span style={{ fontSize: 10, color: '#94a3b8' }}>✅ EN SERV.</span></div><div style={{ background: '#0F172A', borderRadius: 12, padding: '8px', textAlign: 'center' }}><b>1</b><br /><span style={{ fontSize: 10, color: '#94a3b8' }}>📋 ÓRDENES</span></div><div style={{ background: '#FDE8E8', color: '#991b1b', borderRadius: 12, padding: '8px', textAlign: 'center' }}><b style={{ color: '#F87171' }}>0</b><br /><span style={{ fontSize: 10 }}>⚠️ MP VENC.</span></div></div>
              <div style={{ display: 'flex', gap: 8 }}><button onClick={() => setVerFicha(x)} style={{ flex: 1, background: '#7AA8E6', color: '#fff', border: 0, padding: '12px', borderRadius: 99, fontWeight: 700, cursor: 'pointer' }}>Ver ficha →</button><button onClick={() => abrirEditar(x)} style={{ width: 80, background: '#13233A', color: '#fff', border: '1px solid #334155', padding: '12px', borderRadius: 99, cursor: 'pointer', fontWeight: 600 }}>Editar</button><button onClick={() => toggleActivo(x)} style={{ width: 110, background: '#13233A', color: '#fff', border: '1px solid #334155', padding: '12px', borderRadius: 99, cursor: 'pointer', fontWeight: 600 }}>{d.status === 'Activo' ? 'Desactivar' : 'Activar'}</button></div>
            </div>); })}
        </div>
        {filtrados.length === 0 && <p style={{ color: '#94a3b8' }}>Sin clientes con esos filtros. Dale a + Nuevo cliente para crear el primero.</p>}
        <div style={{ borderTop: '1px solid #1e3a5f', marginTop: 32, padding: '18px 0 24px', textAlign: 'center', color: '#94a3b8', fontSize: 12, lineHeight: 1.6 }}>
          ENVEX BIOMÉDICA · CMMS - Control de Servicios Biomédicos.<br />Basado en OMS, Introducción a la gestión de inventarios de equipo médico (2012) y catálogo de servicios basado en NOM-016-SSA3-2012 y estructura funcional OMS.<br />Este sistema organiza los campos del manual; no sustituye la verificación técnica ni la normativa local vigente.
        </div>
      </>)}
      {vista !== 'clientes' && (<><h2>{vista === 'equipos' ? 'Inventario / Equipos' : vista === 'ordenes' ? 'Órdenes de Servicio' : 'Proveedores'}</h2><p>Viene en Parte 3 y Parte 4. Por ahora Clientes ya esta como el original.</p><button onClick={() => setVista('clientes')} style={{ width: 220, background: '#7AA8E6', border: 0, padding: 12, borderRadius: 99, color: '#fff', fontWeight: 700 }}>Volver a Clientes</button></>)}
    </div>
    {showNuevo && (<div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.6)', display: 'flex', justifyContent: 'center', alignItems: 'flex-start', overflowY: 'auto', zIndex: 50, padding: '20px 0' }}><div style={{ width: '100%', maxWidth: 720, background: '#0b2a3a', borderRadius: 20, padding: 24, color: '#fff' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}><h2 style={{ margin: 0 }}>{editandoId ? 'Editar cliente' : 'Nuevo cliente'}</h2><button onClick={() => { setShowNuevo(false); setEditandoId(null); }} style={{ width: 36, background: '#fff', color: '#000', borderRadius: 99 }}>X</button></div>
      <p style={{ color: '#cbd5e1', fontSize: 14 }}>Nombre y contacto principal son obligatorios.</p>
      <div style={{ background: '#123a52', padding: 16, borderRadius: 14, marginBottom: 12 }}><h3 style={{ margin: '0 0 12px' }}>Datos del cliente</h3><div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}><div><label style={labelStyle}>NOMBRE DEL CLIENTE / RAZON SOCIAL **</label><input style={inputStyle} placeholder="Ej. Hospital General San Rafael" value={fNombre} onChange={e => setFNombre(e.target.value)} /></div><div><label style={labelStyle}>TIPO *</label><select value={fTipo} onChange={e => setFTipo(e.target.value)} style={inputStyle}><option>Hospital</option><option>Clinica</option><option>Laboratorio</option><option>Consultorio</option><option>Gabinete de Rayos X</option><option>Spa</option></select></div><div><label style={labelStyle}>RFC</label><input style={inputStyle} placeholder="Ej. HGS880101ABC" value={fRFC} onChange={e => setFRFC(e.target.value)} /></div><div><label style={labelStyle}>ESTADO</label><select value={fEstado} onChange={e => setFEstado(e.target.value)} style={inputStyle}><option>Activo</option><option>Inactivo</option></select></div></div></div>
      <div style={{ background: '#123a52', padding: 16, borderRadius: 14, marginBottom: 12 }}><h3 style={{ margin: '0 0 12px' }}>Contacto principal</h3><div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}><div><label style={labelStyle}>NOMBRE DEL CONTACTO **</label><input style={inputStyle} value={fContacto} onChange={e => setFContacto(e.target.value)} /></div><div><label style={labelStyle}>TELEFONO</label><input style={inputStyle} placeholder="55 0000 0000" value={fTel} onChange={e => setFTel(e.target.value)} /></div><div><label style={labelStyle}>CORREO</label><input style={inputStyle} placeholder="contacto@ejemplo.local" value={fCorreo} onChange={e => setFCorreo(e.target.value)} /></div></div></div>
      <div style={{ background: '#123a52', padding: 16, borderRadius: 14 }}><h3 style={{ margin: '0 0 12px' }}>Ubicacion y notas</h3><div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}><div><label style={labelStyle}>DIRECCION</label><input style={inputStyle} placeholder="Calle, numero y colonia" value={fDir} onChange={e => setFDir(e.target.value)} /></div><div><label style={labelStyle}>CIUDAD</label><input style={inputStyle} value={fCiudad} onChange={e => setFCiudad(e.target.value)} /></div><div><label style={labelStyle}>ESTADO</label><input style={inputStyle} value={fEstadoUb} onChange={e => setFEstadoUb(e.target.value)} /></div></div><label style={{ ...labelStyle, marginTop: 12 }}>NOTAS</label><textarea style={{ ...inputStyle, minHeight: 90 }} placeholder="Horarios, requisitos de visita, acuerdos..." value={fNotas} onChange={e => setFNotas(e.target.value)} /></div>
      <p style={{ color: '#fca5a5' }}>{cMsg}</p><div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 14 }}><button onClick={() => { setShowNuevo(false); setEditandoId(null); }} style={{ width: 130, background: '#334155', border: 0, padding: 12, borderRadius: 99, color: '#fff' }}>Cancelar</button><button onClick={guardarCliente} style={{ width: 180, background: '#7AA8E6', border: 0, padding: 12, borderRadius: 99, color: '#fff', fontWeight: 700 }}>{editandoId ? 'Guardar cambios' : 'Guardar cliente'}</button></div>
    </div></div>)}
    {verFicha && (<div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.6)', display: 'flex', justifyContent: 'center', alignItems: 'flex-start', overflowY: 'auto', zIndex: 50, padding: '20px 0' }}><div style={{ width: '100%', maxWidth: 640, background: '#0b2a3a', borderRadius: 20, padding: 24 }}><div style={{ display: 'flex', justifyContent: 'space-between' }}><h2 style={{ margin: 0 }}>Ficha de cliente</h2><button onClick={() => setVerFicha(null)} style={{ width: 36, background: '#fff', color: '#000', borderRadius: 99 }}>X</button></div>{(() => { let d = verFicha.data || {}; return (<div style={{ marginTop: 14 }}><b style={{ fontSize: 18 }}>{d.name}</b><p style={{ color: '#cbd5e1' }}>{d.clientId} - {d.type} - {d.status}<br />Contacto: {d.contactName} - {d.phone} - {d.email}<br />Direccion: {d.address} {d.city} {d.state}<br />RFC: {d.rfc || '--'}<br />Notas: {d.notes || '-'}</p><p>Equipos asignados: {equipos.filter(e => (e.data?.clientId || '') === (d.clientId || '')).length}</p><button onClick={() => { let x = verFicha; setVerFicha(null); abrirEditar(x); }} style={{ width: 180, background: '#7AA8E6', border: 0, padding: 12, borderRadius: 99, color: '#fff' }}>Editar</button></div>) })()}</div></div>)}
  </div>);
}
