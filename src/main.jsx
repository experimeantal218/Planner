import React from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

function App() {
  return (
    <main className="min-h-screen bg-galaxy-900 text-slate-100 flex items-center justify-center px-6">
      <section className="max-w-2xl w-full rounded-2xl border border-witch-400/30 bg-galaxy-800/80 shadow-soft p-8 backdrop-blur">
        <p className="text-witch-300 uppercase tracking-[0.22em] text-xs mb-3">Inner Temple</p>
        <h1 className="text-3xl md:text-4xl font-semibold mb-3">Galaxy Prototype is rendering ✨</h1>
        <p className="text-slate-300 leading-relaxed">
          The missing React entry file has been restored. You can now build on this baseline and add
          your core experience components.
        </p>
      </section>
    </main>
  )
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
