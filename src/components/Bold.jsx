// Convierte **texto** en <strong>texto</strong> dentro de una cadena.
export default function Bold({ text }) {
  const parts = String(text).split(/\*\*(.+?)\*\*/g)
  return (
    <>
      {parts.map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))}
    </>
  )
}
