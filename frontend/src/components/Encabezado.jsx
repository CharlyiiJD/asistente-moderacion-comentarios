import { Globe } from 'lucide-react'

export default function Encabezado() {
  return (
    <header className="animate-fade-up pt-7 pb-6 text-center sm:pt-9 sm:pb-7">
      <h1 className="font-display text-3xl leading-tight font-bold tracking-tight text-balance text-slate-900 sm:text-4xl">
        Asistente de Moderación de{' '}
        <span className="relative inline-block">
          <span className="relative z-10 bg-gradient-to-r from-blue-700 via-blue-600 to-sky-500 bg-clip-text text-transparent">
            Comentarios
          </span>
          {/* subrayado amarillo */}
          <span aria-hidden className="absolute inset-x-0 bottom-0.5 h-2.5 rounded-full bg-yellow-300/70" />
        </span>
      </h1>

      <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
        <p className="text-sm text-pretty text-slate-500 sm:text-base">
          Detección de discurso de odio con Transfer Learning: GloVe Twitter + BiLSTM
        </p>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-yellow-300 bg-yellow-50 px-2.5 py-0.5 text-xs font-semibold text-yellow-800">
          <Globe className="size-3.5" />
          Los textos deben estar en inglés
        </span>
      </div>
    </header>
  )
}
