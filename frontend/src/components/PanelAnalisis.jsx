import { Eraser, Loader2, MessageSquareText, ScanSearch } from 'lucide-react'

export default function PanelAnalisis({ texto, setTexto, cargando, onAnalizar, onLimpiar, textareaRef }) {
  const vacio = texto.trim().length === 0

  const onKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && !vacio && !cargando) {
      e.preventDefault()
      onAnalizar()
    }
  }

  return (
    <section className="card animate-fade-up flex h-full flex-col p-5 sm:p-6">
      <h2 className="section-title mb-4">
        <span className="section-icon">
          <MessageSquareText className="size-4" />
        </span>
        Analizar texto
      </h2>

      <div className="relative flex flex-1 flex-col rounded-2xl border border-blue-100 bg-blue-50/40 transition focus-within:border-blue-400 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-500/10">
        <textarea
          ref={textareaRef}
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          onKeyDown={onKeyDown}
          rows={6}
          placeholder="Write or paste a comment in English..."
          aria-label="Comentario a analizar"
          className="block min-h-40 w-full flex-1 resize-y rounded-2xl bg-transparent px-4 pt-4 pb-9 text-[15px] leading-relaxed text-slate-800 placeholder:text-slate-400 focus:outline-none"
        />
        <span className="pointer-events-none absolute right-3 bottom-2.5 text-xs text-slate-400 tabular-nums">
          {texto.length} caracteres
        </span>
      </div>

      <div className="mt-4 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="hidden text-xs text-slate-400 sm:block">
          <kbd className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-sans text-[11px] text-slate-500">Ctrl</kbd> +{' '}
          <kbd className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-sans text-[11px] text-slate-500">Enter</kbd>{' '}
          para analizar
        </p>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={onLimpiar}
            disabled={cargando || texto.length === 0}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-40 sm:flex-none"
          >
            <Eraser className="size-4" />
            Limpiar
          </button>
          <button
            type="button"
            onClick={onAnalizar}
            disabled={vacio || cargando}
            className="inline-flex flex-[2] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-700 to-blue-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none disabled:hover:brightness-100 sm:flex-none"
          >
            {cargando ? <Loader2 className="size-4 animate-spin" /> : <ScanSearch className="size-4" />}
            {cargando ? 'Analizando…' : 'Analizar'}
          </button>
        </div>
      </div>
    </section>
  )
}
