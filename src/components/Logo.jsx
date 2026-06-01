export default function Logo({ size = 'md' }) {
  const sizes = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-3xl',
  }

  return (
    <div className={`flex items-center gap-2 font-syne font-800 ${sizes[size]}`}>
      <div className="flex items-center gap-2">
        {/* Diamond Shape */}
        <div className="relative w-6 h-6">
          <div
            className="absolute w-3 h-3 bg-accent-primary transform rotate-45"
            style={{
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%) rotate(45deg)',
            }}
          ></div>
        </div>
        <span className="text-text-primary">SP·IA</span>
        <span className="text-accent-primary">Gemini</span>
      </div>
    </div>
  )
}
