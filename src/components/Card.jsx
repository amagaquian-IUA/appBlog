export const CardTitle = ({ title }) => {
    return (
        <h2 className="text-2xl font-bold text-white text-center">{title}</h2>
    )
}

export const CardContent = ({ children, className }) => {
    return (
        <div className={`text-white ${className}`}>{children}</div>
    )
}

export  const Card = ({ children, className }) => {
    return (
        <div className={`border-2 bg-slate-800/20 border-slate-500 rounded-3xl p-4 text-white flex flex-row gap-2 backdrop-blur-xl ${className}`}>
            {children}
        </div>
    )
}