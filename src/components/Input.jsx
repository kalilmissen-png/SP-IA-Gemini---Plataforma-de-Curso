export default function Input({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  required = false,
  className = '',
  ...props
}) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-text-primary font-dm-sans font-500 mb-2">
          {label}
          {required && <span className="text-danger ml-1">*</span>}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`w-full bg-bg-card border border-border-subtle focus:border-accent-primary focus:outline-none rounded-lg h-12 px-4 text-text-primary placeholder-text-muted transition-all duration-300 ${className}`}
        {...props}
      />
      {error && <p className="text-danger text-sm mt-1 font-dm-sans">{error}</p>}
    </div>
  )
}
