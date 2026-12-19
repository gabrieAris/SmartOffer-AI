import {
  Zap,
  LayoutDashboard,
  Search,
  Flame,
  TrendingDown,
  Heart,
  Bell,
  Settings,
} from 'lucide-react'

import { NavLink } from 'react-router-dom'

const menuItems = [
  { name: 'Inicio', icon: LayoutDashboard, path: '/' },
  { name: 'Explorar', icon: Search, path: '/explorar' },
  { name: 'Ofertas del día', icon: Flame, path: '/ofertas' },
  { name: 'Historial', icon: TrendingDown, path: '/historial' },
  { name: 'Favoritos', icon: Heart, path: '/favoritos' },
  { name: 'Mis alertas', icon: Bell, path: '/alertas' },
]

function linkClass({ isActive }: { isActive: boolean }) {
  return `flex w-full items-center gap-3 rounded-xl px-4 py-3
    text-sm transition-colors ${
      isActive
        ? 'bg-emerald-400/10 text-emerald-400'
        : 'text-slate-400 hover:bg-slate-800 hover:text-white'
    }`
}

function Sidebar() {
  return (
    <aside className="hidden h-screen w-64 shrink-0 flex-col border-r border-slate-800 bg-[#0b1119] p-5 md:sticky md:top-0 md:flex">

      {/* Logotipo */}
      <NavLink to="/" className="mb-12 flex items-center gap-3">
        <Zap size={32} className="text-emerald-400" />

        <h1 className="text-xl font-bold">
          SmartOffer
          <span className="text-emerald-400"> AI</span>
        </h1>
      </NavLink>

      <p className="mb-4 text-xs font-semibold tracking-widest text-slate-500">
        GENERAL
      </p>

      {/* Menú principal */}
      <nav className="space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={linkClass}
          >
            <item.icon size={20} />
            {item.name}
          </NavLink>
        ))}
      </nav>

      {/* Preferencias */}
      <div className="mt-10">

        <p className="mb-4 text-xs font-semibold tracking-widest text-slate-500">
          PREFERENCIAS
        </p>

        <NavLink
          to="/configuracion"
          className={linkClass}
        >
          <Settings size={20} />
          Configuración
        </NavLink>

      </div>

      {/* Pie del menú */}
      <div className="mt-auto border-t border-slate-800 pt-5">
        <p className="text-xs text-slate-500">
          SmartOffer AI v0.1.0
        </p>

        <p className="mt-1 text-xs text-slate-500">
          Versión de desarrollo
        </p>
      </div>

    </aside>
  )
}

export default Sidebar