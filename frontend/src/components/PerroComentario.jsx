import { useState } from 'react'
import { FRASES_PERRO, PERROS } from '../clases'

const ESTILO_GLOBO = {
  Neutral: { fondo: '#eff6ff', borde: '#93c5fd', texto: 'text-blue-900' },
  Ofensivo: { fondo: '#fefce8', borde: '#facc15', texto: 'text-amber-900' },
  Odio: { fondo: '#fef2f2', borde: '#f87171', texto: 'text-red-900' },
}

/** Perro que "habla" en un globo de texto según la clase más votada. */
export default function PerroComentario({ etiqueta, frase: fraseFija }) {
  // Frase al azar; el componente se vuelve a montar con cada análisis.
  const [fraseAzar] = useState(() => {
    const lista = FRASES_PERRO[etiqueta]
    return lista[Math.floor(Math.random() * lista.length)]
  })
  const frase = fraseFija ?? fraseAzar
  const perro = PERROS[etiqueta]
  const globo = ESTILO_GLOBO[etiqueta]
  const enojado = etiqueta !== 'Neutral'

  return (
    <div className="flex flex-col items-center">
      <div
        className={`globo animate-bubble relative max-w-sm rounded-3xl border-2 px-5 py-3.5 text-center font-display text-[15px] leading-snug font-semibold shadow-lg shadow-blue-900/5 ${globo.texto}`}
        style={{ background: globo.fondo, borderColor: globo.borde, '--globo-fondo': globo.fondo, '--globo-borde': globo.borde }}
      >
        {frase}
      </div>

      <div className="animate-pop mt-4">
        <div className={enojado ? 'animate-shake' : 'animate-bob'}>
          <img
            src={perro.src}
            alt={perro.alt}
            width={1254}
            height={1254}
            className="size-40 object-contain drop-shadow-[0_14px_20px_rgb(30_64_175/0.25)] sm:size-44"
          />
        </div>
      </div>
    </div>
  )
}
