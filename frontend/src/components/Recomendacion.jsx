import { Gavel } from 'lucide-react'
import PerroComentario from './PerroComentario'

/** Recomendación de moderación + el perro que opina. */
export default function Recomendacion({ resultado }) {
  return (
    <section className="card flex flex-1 flex-col p-5">
      <h2 className="section-title mb-3">
        <span className="section-icon">
          <Gavel className="size-4" />
        </span>
        Recomendación
      </h2>

      {resultado ? (
        <div className="animate-fade-up flex flex-1 flex-col">
          <p className="rounded-2xl border border-blue-100 bg-blue-50/60 p-3.5 text-sm leading-relaxed text-slate-700">
            {resultado.accion}
          </p>
          <div className="mt-4 flex justify-center">
            <PerroComentario etiqueta={resultado.etiqueta} />
          </div>
        </div>
      ) : (
        <div className="mt-1 flex justify-center">
          <PerroComentario etiqueta="Neutral" frase="¡Hola! Escribe un comentario y te digo qué opino. 🐾" />
        </div>
      )}
    </section>
  )
}
