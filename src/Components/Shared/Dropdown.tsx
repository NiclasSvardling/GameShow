interface DropdownProps {
  options: optionProps[]
  onChange: React.ChangeEventHandler<HTMLSelectElement>
  className?: string
}

export interface optionProps {
  id: string
  value: string
  label?: string
}

export const Dropdown: React.FC<DropdownProps> = ({ options, onChange, className }) => {
  return (
    <select onChange={onChange} className={`min-w-20 ${className ?? ''}`}>
      {options.map((opt, index) => (
        <option key={index} value={opt.value}>
          {opt.label ?? opt.value}
        </option>
      ))}
    </select>
  )
}
