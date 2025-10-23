import { Link } from 'react-router-dom'
export const Navbar = () => {
    return (
        <nav className="sticky top-4 z-50 bg-slate-700/80 backdrop-blur-sm p-2 rounded-3xl w-1/2 mx-auto flex flex-row gap-5 justify-center items-center text-slate-200 font-semibold shadow-lg">
            <Link to="/" className="nav-link hover:text-slate-400 transition-all duration-300">Home</Link>
            <Link to="/articles" className="nav-link hover:text-slate-400 transition-all duration-300">Ver Artículos</Link>
        </nav>
    )
}