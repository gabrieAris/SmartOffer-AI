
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

const menuItems = [
  { name: 'Inicio', icon: LayoutDashboard },
  { name: 'Explorar', icon: Search },
  { name: 'Ofertas del día', icon: Flame },
  { name: 'Historial', icon: TrendingDown },
  { name: 'Favoritos', icon: Heart },
  { name: 'Mis alertas', icon: Bell },
]

function Sidebar() {
  return (
    <aside className="hidden h-screen w-64 shrink-0 flex-col border-r border-slate-800 bg-[#0b1119] p-5 md:sticky md:top-0 md:flex">

      {/* Logotipo */}
      <div className="mb-12 flex items-center gap-3">

        <Zap size={32} className="text-emerald-400" />

        <h1 className="text-xl font-bold">
          SmartOffer
          <span className="text-emerald-400"> AI</span>
        </h1>

      </div>

      <p className="mb-4 text-xs font-semibold tracking-widest text-slate-500">
        GENERAL
      </p>

      {/* Menú principal */}
      <nav className="space-y-2">

        {menuItems.map((item, index) => (
          <button
            key={item.name}
            type="button"
            className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm transition-colors ${
              index === 0
                ? 'bg-emerald-400/10 text-emerald-400'
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <item.icon size={20} />

            {item.name}

          </button>
        ))}

      </nav>

      {/* Preferencias */}
      <div className="mt-10">

        <p className="mb-4 text-xs font-semibold tracking-widest text-slate-500">
          PREFERENCIAS
        </p>

        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-400 transition hover:bg-slate-800 hover:text-white"
        >
          <Settings size={20} />
          Configuración
        </button>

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
