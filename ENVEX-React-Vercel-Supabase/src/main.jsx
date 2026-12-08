import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import './style.css';
createRoot(document.getElementById('root')).render(<ErrorBoundary><App /></ErrorBoundary>);

if ('serviceWorker' in navigator) { let teniaControl = !!navigator.serviceWorker.controller; let recargado = false; navigator.serviceWorker.addEventListener('controllerchange', () => { if (teniaControl && !recargado) { recargado = true; window.location.reload(); } }); window.addEventListener('load', () => { navigator.serviceWorker.register('/sw.js').catch(() => {}); }); }
