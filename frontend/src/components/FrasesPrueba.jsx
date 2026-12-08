import { ChevronDown, FlaskConical } from 'lucide-react'
import { useState } from 'react'
import { CLASES, FRASES_PRUEBA } from '../clases'

const ORDEN = ['Neutral', 'Ofensivo', 'Odio']

/** Panel desplegable con frases de ejemplo; al elegir una se copia a la caja de texto. */
export default function FrasesPrueba({ onElegir }) {
  const [abierto, setAbierto] = useState(false)

  return (
    <section className="card animate-fade-up px-5 py-4 [animation-delay:80ms]">
      <button
        type="button"
        onClick={() => setAbierto((v) => !v)}
        aria-expanded={abierto}
        aria-controls="panel-frases"
        className="section-title w-full cursor-pointer text-left"
      >
        <span className="section-icon">
          <FlaskConical className="size-4" />
        </span>
        Frases de prueba
        <ChevronDown
          className={`ml-auto size-5 text-slate-400 transition-transform duration-300 ${abierto ? 'rotate-180' : ''}`}
        />
      </button>

      {/* Animación de altura con grid-rows 0fr → 1fr */}
      <div
        id="panel-frases"
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${abierto ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
      >
        <div className="overflow-hidden" inert={!abierto}>
          <p className="mt-3 mb-2 text-xs text-slate-400">Haz clic en una frase para copiarla a la caja de texto.</p>
          <div className="space-y-3 pb-1">
            {ORDEN.map((clase) => {
              const estilo = CLASES[clase]
              return (
                <div key={clase}>
                  <p className={`mb-1 text-[11px] font-bold tracking-wider uppercase ${estilo.texto}`}>{clase}</p>
                  <div className="space-y-1.5">
                    {FRASES_PRUEBA[clase].map((frase) => (
                      <button
                        key={frase}
                        type="button"
                        onClick={() => onElegir(frase)}
                        title={frase}
                        className="block w-full truncate rounded-lg border border-slate-100 bg-white px-2.5 py-1.5 text-left text-xs text-slate-600 transition hover:border-blue-200 hover:bg-blue-50/60 hover:text-slate-900"
                        style={{ borderLeft: `3px solid ${estilo.color}` }}
                      >
                        {frase}
                      </button>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
