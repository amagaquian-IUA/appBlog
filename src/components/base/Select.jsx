export const Select = ({ options, name, value, onChange }) => {
    return (
        <select name={name} value={value} onChange={onChange} className="bg-slate-700/80 rounded-xl p-3 text-white">
            {options.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
            ))}
        </select>
    )
}

