import { useCallback, useRef, useState } from 'react'
import { predecir } from './api'
import AvisoError from './components/AvisoError'
import ComoFunciona from './components/ComoFunciona'
import Encabezado from './components/Encabezado'
import FrasesPrueba from './components/FrasesPrueba'
import Historial from './components/Historial'
import PanelAnalisis from './components/PanelAnalisis'
import PieDePagina from './components/PieDePagina'
import Recomendacion from './components/Recomendacion'
import Resultado from './components/Resultado'

const MAX_HISTORIAL = 5

export default function App() {
  const [texto, setTexto] = useState('')
  const [resultado, setResultado] = useState(null)
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState(null)
  const [historial, setHistorial] = useState([])
  const [idResultado, setIdResultado] = useState(0)
  const resultadoRef = useRef(null)
  const textareaRef = useRef(null)
  const peticionRef = useRef(0)

  const analizar = useCallback(async (valor) => {
    const limpio = valor.trim()
    if (!limpio) return
    const id = ++peticionRef.current
    setCargando(true)
    setError(null)
    try {
      const data = await predecir(limpio)
      if (id !== peticionRef.current) return // llegó una petición más nueva
      setResultado(data)
      setIdResultado(id)
      setHistorial((prev) =>
        [{ texto: limpio, etiqueta: data.etiqueta, confianza: data.confianza }, ...prev.filter((h) => h.texto !== limpio)].slice(
          0,
          MAX_HISTORIAL,
        ),
      )
      // En pantallas pequeñas el resultado queda debajo: lo llevamos a la vista.
      if (window.matchMedia('(max-width: 1023px)').matches) {
        requestAnimationFrame(() => resultadoRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
      }
    } catch (e) {
      if (id !== peticionRef.current) return
      setError(e.message)
    } finally {
      if (id === peticionRef.current) setCargando(false)
    }
  }, [])

  const cargarYAnalizar = (frase) => {
    setTexto(frase)
    analizar(frase)
  }

  // Frases de prueba: solo copian el texto; se analiza al pulsar "Analizar".
  const copiarFrase = (frase) => {
    setTexto(frase)
    textareaRef.current?.focus({ preventScroll: true })
  }

  const limpiar = () => {
    setTexto('')
    setResultado(null)
    setError(null)
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Franja superior: azul con una pizca de amarillo y rojo */}
      <div aria-hidden className="flex h-1.5">
        <div className="flex-[8] bg-blue-600" />
        <div className="flex-1 bg-yellow-400" />
        <div className="flex-1 bg-red-500" />
      </div>

      {/* Fondo: brillos difusos azules y patrón de puntos */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-b from-blue-50 via-white to-white">
        <div className="absolute -top-48 left-1/2 h-130 w-205 -translate-x-1/2 rounded-full bg-blue-400/25 blur-[120px]" />
        <div className="absolute top-1/3 -left-40 h-95 w-95 animate-float rounded-full bg-sky-300/25 blur-[110px]" />
        <div className="absolute -right-30 bottom-0 h-105 w-105 animate-float rounded-full bg-yellow-200/30 blur-[120px] [animation-delay:-7s]" />
        <div className="bg-grid absolute inset-0" />
      </div>

      <main className="mx-auto max-w-6xl px-4 pb-10 sm:px-6 lg:px-8">
        <Encabezado />

        {error && <AvisoError mensaje={error} onCerrar={() => setError(null)} />}

        {/* Escritorio: dos columnas independientes [Analizar + Resultado] | [Frases + Recomendación],
            luego Historial a todo el ancho. En celular (display: contents) se ordenan con order-*. */}
        <div className="flex flex-col gap-6 lg:grid lg:grid-cols-5">
          <div className="contents lg:col-span-3 lg:flex lg:min-w-0 lg:flex-col lg:gap-6">
            <div className="order-1 min-w-0 lg:order-none">
              <PanelAnalisis
                texto={texto}
                setTexto={setTexto}
                cargando={cargando}
                onAnalizar={() => analizar(texto)}
                onLimpiar={limpiar}
                textareaRef={textareaRef}
              />
            </div>
            <div className="order-3 min-w-0 scroll-mt-6 lg:order-none" ref={resultadoRef}>
              <Resultado key={idResultado} resultado={resultado} cargando={cargando} />
            </div>
          </div>

          <div className="contents lg:col-span-2 lg:flex lg:min-w-0 lg:flex-col lg:gap-6">
            <div className="order-2 min-w-0 lg:order-none">
              <FrasesPrueba onElegir={copiarFrase} />
            </div>
            <div className="order-4 flex min-w-0 flex-col lg:order-none lg:flex-1">
              <Recomendacion key={idResultado} resultado={resultado} />
            </div>
          </div>

          <div className="order-5 min-w-0 lg:col-span-5">
            <Historial items={historial} onElegir={cargarYAnalizar} />
          </div>
        </div>

        <ComoFunciona />
      </main>

      <PieDePagina />
    </div>
  )
}
