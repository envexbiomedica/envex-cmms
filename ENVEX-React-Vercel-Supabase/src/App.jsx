import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
const supabase = createClient('https://inwvfvolpgdhihivhtor.supabase.co', 'sb_publishable_hX8XG_Jmb6PhD15MEGxyIg_NgqvR_it');
const USERS=[{u:'admin',p:'envex2026',n:'Administrador Maestro',r:'admin'},{u:'ingeniero1',p:'envex123',n:'Ing. Rodrigo Saavedra Jacobo',r:'ingeniero'},{u:'kevinserrano',p:'envex123',n:'Ing. Kevin de Jesús Serrano',r:'ingeniero'}];
export default function App(){
 const [yo,setYo]=useState(null); const [u,setU]=useState(''); const [p,setP]=useState(''); const [msg,setMsg]=useState(''); const [saludo,setSaludo]=useState('Buenas noches');
 const [vista,setVista]=useState('inicio'); const [clientes,setClientes]=useState([]); const [equipos,setEquipos]=useState([]); const [cMsg,setCMsg]=useState('');
 const [filtro,setFiltro]=useState(''); const [clienteSel,setClienteSel]=useState(null);
 const [showNuevo,setShowNuevo]=useState(false);
 // Campos alta cliente - igual que original
 const [fNombre,setFNombre]=useState(''); const [fTipo,setFTipo]=useState('Hospital'); const [fRFC,setFRFC]=useState(''); const [fEstado,setFEstado]=useState('Activo');
 const [fContacto,setFContacto]=useState(''); const [fTel,setFTel]=useState(''); const [fCorreo,setFCorreo]=useState('');
 const [fDir,setFDir]=useState(''); const [fCiudad,setFCiudad]=useState(''); const [fEstadoUb,setFEstadoUb]=useState(''); const [fNotas,setFNotas]=useState('');
 useEffect(()=>{let h=new Date().getHours(); setSaludo(h>=5&&h<12?'Buenos días':h>=12&&h<20?'Buenas tardes':'Buenas noches');},[]);
 const cargar=async()=>{let c=await supabase.from('clientes').select('*').order('created_at',{ascending:false}); if(c.data) setClientes(c.data); let e=await supabase.from('equipos').select('*').order('created_at',{ascending:false}); if(e.data) setEquipos(e.data);};
 useEffect(()=>{if(yo) cargar();},[yo]);
 const login=()=>{let f=USERS.find(x=>x.u===u.trim()&&x.p===p.trim()); if(!f){setMsg('Usuario o contraseña incorrectos');return} setYo(f);};
 const abrirNuevo=()=>{ if(yo.r!=='admin'){setCMsg('Solo admin puede crear clientes');return} setShowNuevo(true); };
 const guardarCliente=async()=>{
   if(!fNombre.trim()||!fContacto.trim()){setCMsg('⚠️ Nombre del cliente y Nombre del contacto son obligatorios');return}
   let id='CLI-'+String(Date.now()).slice(-3);
   let data={clientId:id, name:fNombre, type:fTipo, rfc:fRFC, status:fEstado, contactName:fContacto, phone:fTel, email:fCorreo, address:fDir, city:fCiudad, state:fEstadoUb, notes:fNotas};
   let r=await supabase.from('clientes').insert([{id, data}]);
   if(r.error){setCMsg('❌ '+r.error.message);return}
   setCMsg('✅ Cliente guardado en Supabase, todos lo ven');
   setFNombre(''); setFRFC(''); setFContacto(''); setFTel(''); setFCorreo(''); setFDir(''); setFCiudad(''); setFEstadoUb(''); setFNotas(''); setFTipo('Hospital'); setFEstado('Activo');
   setShowNuevo(false); cargar();
 };
 if(!yo) return (<div className="login-bg"><div className="card"><div className="top"><img src="/logo.png"/><div className="logo-text"><b>ENVEX</b> <span>BIOMÉDICA</span></div><div className="saludo">{saludo}</div></div><div className="bottom"><h2>LOGIN</h2><input placeholder="Username" value={u} onChange={e=>setU(e.target.value)}/><input placeholder="Password" type="password" value={p} onChange={e=>setP(e.target.value)}/><button onClick={login}>INICIAR SESIÓN</button><p style={{textAlign:'center',color:'#dc2626'}}>{msg}</p></div></div></div>);
 const filtrados=clientes.filter(x=>{let d=x.data||{}; return (d.name||'').toLowerCase().includes(filtro.toLowerCase())||(d.clientId||'').toLowerCase().includes(filtro.toLowerCase())});
 const equiposCliente=clienteSel?equipos.filter(x=>{let d=x.data||{}; return d.clientId===clienteSel; }):[];
 const inputStyle={width:'100%',padding:'13px 14px',borderRadius:12,border:'1px solid #1e3a5f',background:'#0a1f3a',color:'#fff',outline:'none'};
 const labelStyle={fontSize:12,fontWeight:800,letterSpacing:.5,color:'#cbd5e1',marginBottom:6,display:'block'};
 return (<div className="app"><div className="side"><img src="/logo.png"/><div style={{background:'rgba(255,255,255,.12)',padding:12,borderRadius:12,margin:'14px 0'}}><b>{yo.n}</b><br/>{yo.u} · {yo.r}<br/><span className="badge">Conectado a Supabase</span></div>
 <button onClick={()=>setVista('inicio')} style={{display:'block',width:'100%',textAlign:'left',background:vista==='inicio'?'#0ea5e9':'transparent',color:'#fff',border:0,padding:'12px',borderRadius:10,cursor:'pointer',fontSize:15}}>🏠 Inicio</button>
 <button onClick={()=>setVista('clientes')} style={{display:'block',width:'100%',textAlign:'left',background:vista==='clientes'?'#0ea5e9':'transparent',color:'#fff',border:0,padding:'12px',borderRadius:10,cursor:'pointer',fontSize:15}}>👥 Clientes</button>
 <button onClick={()=>setVista('equipos')} style={{display:'block',width:'100%',textAlign:'left',background:vista==='equipos'?'#0ea5e9':'transparent',color:'#fff',border:0,padding:'12px',borderRadius:10,cursor:'pointer',fontSize:15}}>🛠️ Equipos / Inventario</button>
 <button onClick={()=>setVista('ordenes')} style={{display:'block',width:'100%',textAlign:'left',background:vista==='ordenes'?'#0ea5e9':'transparent',color:'#fff',border:0,padding:'12px',borderRadius:10,cursor:'pointer',fontSize:15}}>📋 Órdenes de Servicio</button>
 <button onClick={()=>setVista('notif')} style={{display:'block',width:'100%',textAlign:'left',background:vista==='notif'?'#0ea5e9':'transparent',color:'#fff',border:0,padding:'12px',borderRadius:10,cursor:'pointer',fontSize:15}}>🔔 Notificaciones</button>
 <button onClick={()=>setYo(null)} style={{marginTop:14}}>Salir</button></div><div className="main">
 {vista==='inicio' && (<><h2>Inicio</h2><p>Clientes: <b>{clientes.length}</b> &nbsp; Equipos: <b>{equipos.length}</b></p><button onClick={()=>setVista('clientes')}>Ir a Clientes</button></>)}
 {vista==='clientes' && (<><h2>Clientes — Parte 2 Completa</h2><p style={{color:'#64748b'}}>{cMsg}</p><button onClick={abrirNuevo} style={{width:220,marginBottom:12}}>+ Nuevo cliente</button><input placeholder="Buscar cliente por nombre o ID..." value={filtro} onChange={e=>setFiltro(e.target.value)} style={{marginBottom:12}}/>
 <div style={{background:'#fff',borderRadius:16,padding:12}}>{filtrados.length===0?<p>Sin clientes. Dale a + Nuevo cliente.</p>:filtrados.map(x=>{let d=x.data||{}; return (<div key={x.id} style={{padding:'12px 0',borderBottom:'1px solid #e2e8f0',display:'flex',justifyContent:'space-between',gap:10}}><div><b>{d.name}</b> <span style={{color:'#64748b'}}>({d.clientId})</span><br/><span style={{color:'#64748b',fontSize:13}}>{d.contactName} · {d.phone} · {d.type} · {d.city} {d.state}</span></div><button onClick={()=>setClienteSel(d.clientId)} style={{width:160}}>Ver equipos</button></div>)})}</div>
 {clienteSel && (<div style={{background:'#fff',padding:16,borderRadius:16,marginTop:14}}><h3>Equipos de {clienteSel}</h3><button onClick={()=>setClienteSel(null)}>Cerrar</button>{equiposCliente.length===0?<p>Este cliente aún no tiene equipos. Se agregan en Parte 3.</p>:equiposCliente.map(x=>{let d=x.data||{}; return (<p key={x.id}><b>{d.inventory}</b> — {d.manufacturer} {d.model}</p>)})}</div>)}
 </>)}
 {vista==='equipos' && (<><h2>Equipos / Inventario</h2><p>Viene en Parte 3.</p></>)}
 {vista==='ordenes' && (<><h2>Órdenes de Servicio</h2><p>Viene en Parte 4.</p></>)}
 {vista==='notif' && (<><h2>Notificaciones</h2><p>Viene en Parte 4.</p></>)}
 </div>
 {showNuevo && (<div style={{position:'fixed',inset:0,background:'rgba(0,0,0,.6)',display:'flex',justifyContent:'center',alignItems:'flex-start',overflowY:'auto',zIndex:50,padding:'20px 0'}}><div style={{width:'100%',maxWidth:720,background:'#0b2a3a',borderRadius:20,padding:24,color:'#fff'}}>
 <div style={{display:'flex',justifyContent:'space-between'}}><h2 style={{margin:0}}>Nuevo cliente</h2><button onClick={()=>setShowNuevo(false)} style={{width:36,background:'#fff',color:'#000',borderRadius:99}}>X</button></div>
 <p style={{color:'#cbd5e1',fontSize:14}}>Nombre y contacto principal son obligatorios. Si lo abriste desde el alta de equipo, al guardar el cliente quedará seleccionado en ese equipo sin perder sus datos.</p>
 <div style={{background:'#123a52',padding:16,borderRadius:14,marginBottom:12}}><h3 style={{margin:'0 0 12px'}}>Datos del cliente</h3>
 <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}><div><label style={labelStyle}>NOMBRE DEL CLIENTE / RAZÓN SOCIAL **</label><input style={inputStyle} placeholder="Ej. Hospital General San Rafael" value={fNombre} onChange={e=>setFNombre(e.target.value)}/></div><div><label style={labelStyle}>TIPO *</label><select value={fTipo} onChange={e=>setFTipo(e.target.value)} style={inputStyle}><option>Hospital</option><option>Clínica</option><option>Laboratorio</option><option>Consultorio</option><option>Gabinete de Rayos X</option><option>Spa</option></select></div><div><label style={labelStyle}>RFC</label><input style={inputStyle} placeholder="Ej. HGS880101ABC" value={fRFC} onChange={e=>setFRFC(e.target.value)}/></div><div><label style={labelStyle}>ESTADO</label><select value={fEstado} onChange={e=>setFEstado(e.target.value)} style={inputStyle}><option>Activo</option><option>Inactivo</option></select></div></div></div>
 <div style={{background:'#123a52',padding:16,borderRadius:14,marginBottom:12}}><h3 style={{margin:'0 0 12px'}}>Contacto principal</h3><div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}><div><label style={labelStyle}>NOMBRE DEL CONTACTO **</label><input style={inputStyle} value={fContacto} onChange={e=>setFContacto(e.target.value)}/></div><div><label style={labelStyle}>TELÉFONO</label><input style={inputStyle} placeholder="55 0000 0000" value={fTel} onChange={e=>setFTel(e.target.value)}/></div><div><label style={labelStyle}>CORREO</label><input style={inputStyle} placeholder="contacto@ejemplo.local" value={fCorreo} onChange={e=>setFCorreo(e.target.value)}/></div></div></div>
 <div style={{background:'#123a52',padding:16,borderRadius:14}}><h3 style={{margin:'0 0 12px'}}>Ubicación y notas</h3><div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}><div><label style={labelStyle}>DIRECCIÓN</label><input style={inputStyle} placeholder="Calle, número y colonia" value={fDir} onChange={e=>setFDir(e.target.value)}/></div><div><label style={labelStyle}>CIUDAD</label><input style={inputStyle} value={fCiudad} onChange={e=>setFCiudad(e.target.value)}/></div><div><label style={labelStyle}>ESTADO</label><input style={inputStyle} value={fEstadoUb} onChange={e=>setFEstadoUb(e.target.value)}/></div></div><label style={{...labelStyle,marginTop:12}}>NOTAS</label><textarea style={{...inputStyle,minHeight:90}} placeholder="Horarios, requisitos de visita, acuerdos..." value={fNotas} onChange={e=>setFNotas(e.target.value)} /></div>
 <p style={{color:'#fca5a5'}}>{cMsg}</p>
 <div style={{display:'flex',justifyContent:'flex-end',gap:10,marginTop:14}}><button onClick={()=>setShowNuevo(false)} style={{width:130,background:'#334155'}}>Cancelar</button><button onClick={guardarCliente} style={{width:180}}>Guardar cliente</button></div>
 </div></div>)}
 </div>);
}
