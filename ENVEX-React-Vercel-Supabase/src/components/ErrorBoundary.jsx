import React from 'react';
export default class ErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { error: null }; }
  static getDerivedStateFromError(error) { return { error }; }
  componentDidCatch(error, info) { try { console.error('ENVEX ErrorBoundary:', error, info); } catch {} }
  render() {
    if (this.state.error) {
      return (<div style={{ minHeight: '100vh', background: '#0C1626', color: '#E2E8F0', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, fontFamily: 'Inter, sans-serif' }}><div style={{ background: '#132238', border: '1px solid #1E2E44', borderRadius: 18, padding: 28, maxWidth: 520, width: '100%', textAlign: 'center' }}><div style={{ fontSize: 40 }}>🛠️</div><h1 style={{ margin: '12px 0 8px', fontSize: 20 }}>Algo falló en esta pantalla</h1><p style={{ color: '#93A1B5', fontSize: 13, margin: '0 0 6px' }}>El resto del sistema sigue funcionando. Recarga para volver a intentarlo.</p><p style={{ color: '#64748B', fontSize: 12, margin: '0 0 18px', wordBreak: 'break-word' }}>{String((this.state.error && this.state.error.message) || this.state.error || '')}</p><div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}><button onClick={() => window.location.reload()} style={{ background: '#2563EB', color: '#fff', border: 0, padding: '11px 22px', borderRadius: 99, fontWeight: 700, cursor: 'pointer' }}>Recargar</button><button onClick={() => { this.setState({ error: null }); }} style={{ background: 'transparent', color: '#E2E8F0', border: '1px solid #334155', padding: '11px 22px', borderRadius: 99, fontWeight: 700, cursor: 'pointer' }}>Reintentar</button></div></div></div>);
    }
    return this.props.children;
  }
}
