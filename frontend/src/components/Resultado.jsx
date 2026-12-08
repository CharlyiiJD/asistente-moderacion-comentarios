import { Gauge, Info, Loader2, MessageSquareDashed } from 'lucide-react'
import { useEffect, useState } from 'react'
import { CLASES, ORDEN_CLASES } from '../clases'

const pct = (v) => `${(v * 100).toFixed(1)}%`

function Contenedor({ children }) {
  return (
    <section className="card flex h-full flex-col p-5 sm:p-6">
      <h2 className="section-title mb-4">
        <span className="section-icon">
          <Gauge className="size-4" />
        </span>
        Resultado
      </h2>
      {children}
    </section>
  )
}

function BarraProbabilidad({ clase, valor, destacada }) {
  const [ancho, setAncho] = useState(0)
  useEffect(() => {
    const id = requestAnimationFrame(() => setAncho(valor))
    return () => cancelAnimationFrame(id)
  }, [valor])
  const estilo = CLASES[clase]
  const Icono = estilo.icono

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-sm">
        <span className={`flex items-center gap-1.5 ${destacada ? 'font-semibold text-slate-900' : 'text-slate-500'}`}>
          <Icono className={`size-3.5 ${estilo.texto}`} />
          {clase}
        </span>
        <span className={`tabular-nums ${destacada ? `font-semibold ${estilo.texto}` : 'text-slate-400'}`}>{pct(valor)}</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
        <div
          className={`h-full rounded-full ${estilo.barra} transition-[width] duration-1000 ease-out`}
          style={{ width: `${ancho * 100}%` }}
        />
      </div>
    </div>
  )
}

export default function Resultado({ resultado, cargando }) {
  if (!resultado) {
    return (
      <Contenedor>
        <div className="flex flex-1 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-blue-100 bg-blue-50/40 px-6 py-10 text-center">
          <div className="mb-4 grid size-14 place-items-center rounded-2xl bg-white shadow-md shadow-blue-600/10 ring-1 ring-blue-100">
            {cargando ? (
              <Loader2 className="size-7 animate-spin text-blue-600" />
            ) : (
              <MessageSquareDashed className="size-7 text-blue-600" />
            )}
          </div>
          <p className="font-semibold text-slate-700">
            {cargando ? 'Analizando el comentario…' : 'Escribe un comentario y presiona Analizar'}
          </p>
          <p className="mt-1 text-sm text-slate-400">El resultado del modelo aparecerá aquí.</p>
        </div>
      </Contenedor>
    )
  }

  const { etiqueta, confianza, probabilidades, tokens, tokens_sin_glove } = resultado
  const estilo = CLASES[etiqueta]
  const Icono = estilo.icono
  const sinGlove = new Set(tokens_sin_glove)

  return (
    <Contenedor>
      <div className={`animate-fade-up space-y-5 transition-opacity ${cargando ? 'opacity-50' : ''}`}>
        {/* Etiqueta principal */}
        <div className={`rounded-2xl border ${estilo.borde} ${estilo.bg} p-5`}>
          <div className="flex items-center gap-4">
            <div
              className="grid size-14 shrink-0 place-items-center rounded-2xl bg-white shadow-md"
              style={{ boxShadow: `0 8px 24px -8px ${estilo.color}aa` }}
            >
              <Icono className={`size-8 ${estilo.texto}`} />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">Clasificación</p>
              <p className={`font-display text-3xl font-bold ${estilo.texto}`}>{etiqueta}</p>
            </div>
            <div className="ml-auto text-right">
              <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">Confianza</p>
              <p className="font-display text-2xl font-semibold text-slate-900 tabular-nums">{pct(confianza)}</p>
            </div>
          </div>
        </div>

        {/* Probabilidades */}
        <div className="space-y-3">
          {ORDEN_CLASES.map((c) => (
            <BarraProbabilidad key={c} clase={c} valor={probabilidades[c] ?? 0} destacada={c === etiqueta} />
          ))}
        </div>

        {/* Tokens */}
        <div className="border-t border-blue-50 pt-4">
          <p className="mb-2 text-xs font-semibold tracking-wider text-slate-500 uppercase">
            Tokens procesados ({tokens.length})
          </p>
          {tokens.length === 0 ? (
            <p className="text-sm text-slate-400">No se encontraron palabras reconocibles.</p>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {tokens.map((t, i) =>
                sinGlove.has(t) ? (
                  <span
                    key={i}
                    title="Sin vector GloVe"
                    className="rounded-md border border-slate-100 bg-slate-50 px-2 py-0.5 font-mono text-xs text-slate-400 line-through"
                  >
                    {t}
                  </span>
                ) : (
                  <span
                    key={i}
                    className="rounded-md border border-blue-100 bg-blue-50 px-2 py-0.5 font-mono text-xs text-blue-800"
                  >
                    {t}
                  </span>
                ),
              )}
            </div>
          )}
          {tokens_sin_glove.length > 0 && (
            <p className="mt-3 flex gap-1.5 text-xs leading-relaxed text-slate-500">
              <Info className="mt-0.5 size-3.5 shrink-0" />
              Las palabras tachadas no tienen vector GloVe en el vocabulario del modelo: se tratan como desconocidas
              (&lt;OOV&gt;) y aportan poca información a la predicción.
            </p>
          )}
        </div>
      </div>
    </Contenedor>
  )
}
