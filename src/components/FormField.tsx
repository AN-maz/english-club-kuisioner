interface FormFieldProps {
  name: string
  label: string
  type: 'text' | 'tel' | 'textarea'
  placeholder?: string
  required?: boolean
}

export default function FormField({
  name,
  label,
  type,
  placeholder,
  required,
}: FormFieldProps) {
  const baseClasses =
    'w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition'

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {type === 'textarea' ? (
        <textarea
          name={name}
          placeholder={placeholder}
          required={required}
          rows={4}
          className={`${baseClasses} resize-none`}
        />
      ) : (
        <input
          name={name}
          type={type}
          placeholder={placeholder}
          required={required}
          className={baseClasses}
        />
      )}
    </div>
  )
}
