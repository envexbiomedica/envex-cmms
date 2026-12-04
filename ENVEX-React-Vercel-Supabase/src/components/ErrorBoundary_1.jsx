import React from 'react';
class ErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { hasError: false }; }
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch() {}
  render() {
    if (this.state.hasError) {
      return (<div style={{ padding: 24, color: '#fff', background: '#0C1626', minHeight: '100vh', fontFamily: 'system-ui' }}><h2 style={{ marginTop: 0 }}>Algo salió mal</h2><p style={{ color: '#93A1B5' }}>La aplicación encontró un error. Recarga la página para intentar de nuevo.</p><button onClick={() => window.location.reload()} style={{ background: '#2563EB', color: '#fff', border: 0, padding: '10px 18px', borderRadius: 99, fontWeight: 700, cursor: 'pointer' }}>Recargar</button></div>);
    }
    return this.props.children;
  }
}
export default ErrorBoundary;
