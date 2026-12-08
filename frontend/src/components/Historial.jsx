import { History, RotateCcw } from 'lucide-react'
import { CLASES } from '../clases'

export default function Historial({ items, onElegir }) {
  return (
    <section className="card p-5 sm:p-6">
      <h2 className="section-title mb-4">
        <span className="section-icon">
          <History className="size-4" />
        </span>
        Historial
        <span className="ml-auto text-xs font-normal text-slate-400">últimos 5 · esta sesión</span>
      </h2>

      {items.length === 0 ? (
        <p className="text-sm text-slate-400">Aún no has analizado ningún texto.</p>
      ) : (
        <ul className="space-y-2">
          {items.map((h) => {
            const estilo = CLASES[h.etiqueta]
            return (
              <li key={h.texto}>
                <button
                  type="button"
                  onClick={() => onElegir(h.texto)}
                  className="group flex w-full items-center gap-3 rounded-xl border border-slate-100 bg-white px-3 py-2.5 text-left transition hover:border-blue-200 hover:bg-blue-50/50"
                >
                  <span className="size-2 shrink-0 rounded-full" style={{ background: estilo.color }} />
                  <span className="min-w-0 flex-1 truncate text-sm text-slate-600 group-hover:text-slate-900">{h.texto}</span>
                  <span
                    className={`shrink-0 rounded-md border ${estilo.borde} ${estilo.bg} px-2 py-0.5 text-[11px] font-semibold ${estilo.texto}`}
                  >
                    {h.etiqueta}
                  </span>
                  <RotateCcw className="size-3.5 shrink-0 text-slate-300 transition group-hover:text-blue-600" />
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
