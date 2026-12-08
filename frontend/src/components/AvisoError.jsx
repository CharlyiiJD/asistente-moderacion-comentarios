import { WifiOff, X } from 'lucide-react'

export default function AvisoError({ mensaje, onCerrar }) {
  return (
    <div
      role="alert"
      className="animate-fade-up mb-6 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 shadow-sm"
    >
      <WifiOff className="mt-0.5 size-5 shrink-0 text-red-500" />
      <p className="flex-1 leading-relaxed font-medium">{mensaje}</p>
      <button
        type="button"
        onClick={onCerrar}
        aria-label="Cerrar aviso"
        className="rounded-lg p-1 text-red-400 transition hover:bg-red-100 hover:text-red-700"
      >
        <X className="size-4" />
      </button>
    </div>
  )
}
