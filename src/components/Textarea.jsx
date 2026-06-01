export default function Textarea({
  label,
  placeholder,
  value,
  onChange,
  error,
  rows = 4,
  required = false,
  className = '',
  maxLength,
  ...props
}) {
  const charCount = value?.length || 0

  return (
    <div className="w-full">
      {label && (
        <label className="block text-text-primary font-dm-sans font-500 mb-2">
          {label}
          {required && <span className="text-danger ml-1">*</span>}
        </label>
      )}
      <textarea
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        rows={rows}
        maxLength={maxLength}
        className={`w-full bg-bg-card border border-border-subtle focus:border-accent-primary focus:outline-none rounded-lg px-4 py-3 text-text-primary placeholder-text-muted transition-all duration-300 font-dm-sans resize-none ${className}`}
        {...props}
      />
      <div className="flex justify-between items-center mt-1">
        {error && <p className="text-danger text-sm font-dm-sans">{error}</p>}
        {maxLength && (
          <p className="text-text-muted text-xs font-dm-sans ml-auto">
            {charCount}/{maxLength}
          </p>
        )}
      </div>
    </div>
  )
}
