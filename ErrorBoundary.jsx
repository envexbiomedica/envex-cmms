import React from "react";
export default class ErrorBoundary extends React.Component {
  constructor(p) { super(p); this.state = { error: null }; }
  static getDerivedStateFromError(e) { return { error: e }; }
  render() {
    if (this.state.error) return <div style={{ padding: 24, fontFamily: "system-ui" }}><h2>Algo falló al cargar esta vista.</h2><p>Recarga la página.</p></div>;
    return this.props.children;
  }
}
