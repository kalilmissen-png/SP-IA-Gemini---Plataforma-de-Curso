export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  ...props
}) {
  const baseStyles = 'font-dm-sans font-500 rounded-lg transition-all duration-300 flex items-center justify-center gap-2'

  const variants = {
    primary: 'bg-accent-primary text-text-primary hover:bg-[#1d4ed8] hover:shadow-lg hover:shadow-accent-glow disabled:opacity-50',
    secondary: 'border border-accent-primary text-accent-primary hover:bg-accent-glow disabled:opacity-50',
    ghost: 'text-accent-primary hover:bg-accent-glow disabled:opacity-50',
    danger: 'bg-danger text-text-primary hover:bg-[#991b1b] disabled:opacity-50',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-7 py-3 text-base',
    lg: 'px-7 py-3 h-[52px] text-base',
  }

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}
