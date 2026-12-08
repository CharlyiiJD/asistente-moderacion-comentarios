export default function PieDePagina() {
  return (
    <footer className="bg-blue-700 py-8 text-center text-sm text-blue-100">
      <p className="font-display font-semibold text-white">IS056B — Ingeniería del Conocimiento</p>
      <p className="mt-1">Universidad Nacional del Centro del Perú · 2026-II</p>
      <div aria-hidden className="mx-auto mt-4 flex h-1 w-16 overflow-hidden rounded-full">
        <span className="flex-[3] bg-white" />
        <span className="flex-1 bg-yellow-400" />
        <span className="flex-1 bg-red-500" />
      </div>
    </footer>
  )
}
