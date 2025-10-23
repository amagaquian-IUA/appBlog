export const Pill = ({ label, variant = 'primary' }) => {
    const variants = {
        primary: 'bg-slate-200/80  text-slate-700 hover:bg-slate-200 text-slate-900 transition-all duration-300 ',
        secondary: 'bg-slate-500/20  text-white hover:bg-slate-500/50 transition-all duration-300',
        danger: 'bg-rose-500/80  text-white hover:bg-rose-600/80 transition-all duration-300',
        success: 'bg-emerald-500/80  text-white hover:bg-emerald-600/80 transition-all duration-300',
        warning: 'bg-amber-500/80  text-white hover:bg-amber-600/80 transition-all duration-300',
        info: 'bg-cyan-500/80  text-white hover:bg-cyan-600/80 transition-all duration-300',
    }
    return (
        <span className={`text-slate-100 rounded-xl px-3 py-1 ${variants[variant]}`}>{label}</span>
    )
}