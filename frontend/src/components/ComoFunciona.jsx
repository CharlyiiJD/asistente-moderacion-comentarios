import { Binary, BrainCircuit, HeartHandshake, Layers, Sparkle, Workflow } from 'lucide-react'

const PASOS = [
  {
    icono: Sparkle,
    titulo: 'Limpieza del texto',
    desc: 'Minúsculas, URLs → <url>, menciones → <user>, se quitan "RT" y "#".',
  },
  {
    icono: Binary,
    titulo: 'Tokens → índices',
    desc: 'Cada palabra se convierte en su índice del vocabulario; las desconocidas pasan a <OOV>.',
  },
  {
    icono: Layers,
    titulo: 'Embeddings GloVe Twitter',
    desc: 'Vectores de 100 dimensiones preentrenados (transfer learning), ajustados con fine-tuning.',
  },
  {
    icono: BrainCircuit,
    titulo: 'BiLSTM → probabilidades',
    desc: 'Una LSTM bidireccional lee la secuencia y devuelve la probabilidad de Odio / Ofensivo / Neutral.',
  },
]

export default function ComoFunciona() {
  return (
    <section className="mt-16">
      <h2 className="section-title mb-6 justify-center text-2xl">
        <span className="section-icon">
          <Workflow className="size-4" />
        </span>
        Cómo funciona
      </h2>

      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PASOS.map(({ icono: Icono, titulo, desc }, i) => (
          <li key={titulo} className="card relative p-5 transition hover:-translate-y-1 hover:border-blue-200">
            <span className="absolute top-3 right-4 font-display text-5xl font-bold text-blue-100">{i + 1}</span>
            <div className="relative mb-4 grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-blue-600 to-sky-500 text-white shadow-lg shadow-blue-600/25">
              <Icono className="size-5" />
            </div>
            <h3 className="relative font-display font-semibold text-slate-900">
              {i + 1}. {titulo}
            </h3>
            <p className="relative mt-1.5 text-sm leading-relaxed text-slate-500">{desc}</p>
          </li>
        ))}
      </ol>

      <div className="mx-auto mt-6 flex max-w-2xl items-start gap-3 rounded-2xl border border-yellow-300 bg-yellow-50 px-5 py-4 text-sm font-medium text-yellow-900">
        <HeartHandshake className="mt-0.5 size-5 shrink-0 text-yellow-600" />
        <p>El modelo sirve para priorizar la revisión humana, no para reemplazarla.</p>
      </div>
    </section>
  )
}
