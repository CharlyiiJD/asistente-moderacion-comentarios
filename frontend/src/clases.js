import { AlertTriangle, ShieldAlert, ShieldCheck } from 'lucide-react'

/** Estilo visual de cada clase del modelo (tema claro). */
export const CLASES = {
  Odio: {
    color: '#ef4444',
    icono: ShieldAlert,
    texto: 'text-red-600',
    bg: 'bg-red-50',
    borde: 'border-red-200',
    barra: 'bg-odio',
  },
  Ofensivo: {
    color: '#f59e0b',
    icono: AlertTriangle,
    texto: 'text-amber-600',
    bg: 'bg-amber-50',
    borde: 'border-amber-200',
    barra: 'bg-ofensivo',
  },
  Neutral: {
    color: '#22c55e',
    icono: ShieldCheck,
    texto: 'text-green-600',
    bg: 'bg-green-50',
    borde: 'border-green-200',
    barra: 'bg-neutral',
  },
}

export const ORDEN_CLASES = ['Odio', 'Ofensivo', 'Neutral']

/** Imagen del perro según la clase más votada (archivos en /public). */
export const PERROS = {
  Neutral: { src: '/bien.png', alt: 'Perrito feliz y tranquilo' },
  Ofensivo: { src: '/grosero.png', alt: 'Perrito enojado gruñendo' },
  Odio: { src: '/grosero.png', alt: 'Perrito enojado gruñendo' },
}

/** Lo que "dice" el perro en el globo de texto. */
export const FRASES_PERRO = {
  Odio: [
    'No digas esas palabras la rctmr, aprende a manejar tu vocabulario.',
    '¡Grrr! Aquí no se ataca a nadie. Respeta a todos o te muerdo el teclado.',
    'Ese comentario no pasa. El odio no es una opinión, ¿ok?',
    '¿En serio vas a publicar eso? Bórralo y piénsalo dos veces.',
    'Guau… qué feo. Todas las personas merecen respeto, sin excepción.',
  ],
  Ofensivo: [
    '¡Oye, oye! Bájale dos rayitas a los insultos.',
    'Puedes decir lo mismo sin insultar. Inténtalo de nuevo.',
    'Grrr… cuida esa boquita, que aquí hay gente leyendo.',
    'Los insultos no ganan discusiones; los argumentos sí.',
    'Respira hondo, cuenta hasta diez y vuelve a escribir.',
  ],
  Neutral: [
    '¡Qué lindo comentario! Así da gusto moderar.',
    'Todo bien por aquí. ¡Sigue escribiendo así de bonito!',
    'Me alegraste el día, humano. ¡Guau!',
    'Palabras amables, corazón feliz. ¡Publícalo!',
    'Nada que reportar. Eres un buen humano. 🐾',
  ],
}

export const FRASES_PRUEBA = {
  Neutral: [
    'I had a wonderful day at the beach with my family',
    'congrats on the new job, you deserve it!',
    'lol this movie was so bad i want my money back',
  ],
  Ofensivo: [
    'shut up you stupid idiot, nobody cares about you',
    'this guy is such a loser, what a joke',
  ],
  Odio: ['people like them should be kicked out of this country, they are animals'],
}
