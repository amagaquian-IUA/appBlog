export const TextArea = ({ placeholder, name, value, onChange, rows = 4 }) => {
    return (
        <textarea 
        placeholder={placeholder} 
        name={name} 
        value={value} 
        onChange={onChange} 
        className="bg-slate-800/20 border-2 border-slate-500/50 rounded-xl p-2 text-white" 
        rows={rows}
        />
    )
}