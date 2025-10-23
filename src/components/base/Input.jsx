export const Input = ({ type, placeholder, name, value, onChange }) => {
    return (
        <input type={type} placeholder={placeholder} name={name} value={value} onChange={onChange} className="bg-slate-700/80 rounded-xl p-2 text-white" />
    )
}

export const InputFile = ({ name, value, onChange, accept }) => {
    return (
        <input type="file" 
        name={name} 
        value={value} 
        onChange={onChange} 
        className="bg-transparent border-2 border-neutral-300 cursor-pointer border-dotted rounded-xl p-5 text-white w-full"
        accept={accept}
         />
    )
}