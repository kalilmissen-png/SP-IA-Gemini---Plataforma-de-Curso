export default function Card({ children, className = '', hover = false }) {
  return (
    <div
      className={`bg-bg-card border border-border-subtle rounded-xl p-6 ${
        hover ? 'hover:border-border-accent hover:shadow-lg transition-all duration-300 hover:translate-y-[-4px]' : ''
      } ${className}`}
    >
      {children}
    </div>
  )
}
