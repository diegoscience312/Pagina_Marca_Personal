import React, { Suspense, lazy } from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import App from './App.jsx'
import Comunidad from './pages/Comunidad.jsx'
import Stack from './pages/Stack.jsx'
import SobreMi from './pages/SobreMi.jsx'
import TrabajaConmigo from './pages/TrabajaConmigo.jsx'
import './index.css'

// Carga diferida: la página de guías (y la librería del visor PDF) solo se
// descarga cuando alguien visita /guias, manteniendo ligero el home.
const Guias = lazy(() => import('./pages/Guias.jsx'))

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/comunidad" element={<Comunidad />} />
        <Route path="/asesoria" element={<Navigate to="/trabaja-conmigo" replace />} />
        <Route path="/stack" element={<Stack />} />
        <Route path="/sobre-mi" element={<SobreMi />} />
        <Route path="/trabaja-conmigo" element={<TrabajaConmigo />} />
        <Route
          path="/guias"
          element={
            <Suspense fallback={<div className="min-h-screen bg-[#0a0a0a]" />}>
              <Guias />
            </Suspense>
          }
        />
        {/* Link personalizado y compartible por guía: /guias/<id> */}
        <Route
          path="/guias/:guiaId"
          element={
            <Suspense fallback={<div className="min-h-screen bg-[#0a0a0a]" />}>
              <Guias />
            </Suspense>
          }
        />
      </Routes>
    </BrowserRouter>
    <Analytics />
    <SpeedInsights />
  </React.StrictMode>,
)
