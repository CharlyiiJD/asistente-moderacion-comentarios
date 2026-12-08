const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8000').replace(/\/+$/, '')

export class ApiError extends Error {
  constructor(message, { conexion = false } = {}) {
    super(message)
    this.conexion = conexion
  }
}

/** Envía el texto al backend y devuelve la predicción del modelo. */
export async function predecir(texto) {
  let res
  try {
    res = await fetch(`${API_URL}/predecir`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ texto }),
    })
  } catch {
    throw new ApiError('No se pudo conectar con el modelo. Verifica que el backend esté encendido.', {
      conexion: true,
    })
  }

  if (!res.ok) {
    let detalle = `Error ${res.status} del servidor.`
    try {
      const data = await res.json()
      if (typeof data.detail === 'string') detalle = data.detail
    } catch {
      /* respuesta sin JSON */
    }
    throw new ApiError(detalle)
  }
  return res.json()
}
