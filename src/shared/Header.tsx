import { NavLink, Link } from 'react-router-dom'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'text-white bg-teal-600' : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'}`

export default function Header() {
  return (
    <header className="border-b bg-white sticky top-0 z-40">
      <div className="container-page flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2 font-semibold text-slate-900">
          <span className="inline-block h-8 w-8 rounded-md bg-brand/90" aria-hidden></span>
          <span>SUF Charity</span>
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          <NavLink to="/" className={navLinkClass} end>Home</NavLink>
          <NavLink to="/about" className={navLinkClass}>About</NavLink>
          <NavLink to="/programs" className={navLinkClass}>Programs</NavLink>
          <NavLink to="/impact" className={navLinkClass}>Impact</NavLink>
          <NavLink to="/gallery" className={navLinkClass}>Gallery</NavLink>
          <NavLink to="/contact" className={navLinkClass}>Contact</NavLink>
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/donate" className="btn-primary">Donate</Link>
        </div>
      </div>
    </header>
  )
}


