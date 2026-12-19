import { Bell, CircleUserRound, Zap } from 'lucide-react'
import { Outlet, useLocation, NavLink } from 'react-router-dom'

import Sidebar from '../components/Sidebar'

const pageInfo: Record<string, {
  title: string
  description: string
  label: string
}> = {
  '/': {
    title: 'Panel principal',
    description: 'Encuentra las mejores oportunidades.',
    label: 'Inicio',
  },
  '/explorar': {
    title: 'Explorar productos',
    description: 'Busca y compara las mejores ofertas.',
    label: 'Explorar',
  },
  '/ofertas': {
    title: 'Ofertas del día',
    description: 'Descubre oportunidades de ahorro.',
    label: 'Ofertas',
  },
  '/historial': {
    title: 'Historial de precios',
    description: 'Consulta la evolución de los precios.',
    label: 'Historial',
  },
  '/favoritos': {
    title: 'Mis favoritos',
    description: 'Consulta tus productos guardados.',
    label: 'Favoritos',
  },
  '/alertas': {
    title: 'Mis alertas',
    description: 'Administra tus alertas de precios.',
    label: 'Alertas',
  },
  '/configuracion': {
    title: 'Configuración',
    description: 'Administra tus preferencias.',
    label: 'Configuración',
  },
}

function MainLayout() {
  const location = useLocation()

  const currentPage = pageInfo[location.pathname] || pageInfo['/']

  return (
    <div className="flex min-h-screen bg-[#090e16] text-white">

      <Sidebar />

      <div className="min-w-0 flex-1">

        {/* Barra superior */}
        <header className="flex items-center justify-between border-b border-slate-800 px-6 py-5">

          <div>

            <div className="mb-2 flex items-center gap-2 md:hidden">
              <Zap className="text-emerald-400" />
              <span className="font-bold">SmartOffer AI</span>
            </div>

            <h2 className="text-xl font-bold">
              {currentPage.title}
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              {currentPage.description}
            </p>

          </div>

          <div className="flex items-center gap-5">

            <NavLink to="/alertas" aria-label="Notificaciones">
              <Bell className="text-slate-400 hover:text-emerald-400" />
            </NavLink>

            <NavLink to="/configuracion" aria-label="Configuración">
              <CircleUserRound
                size={30}
                className="text-slate-400 hover:text-emerald-400"
              />
            </NavLink>

          </div>

        </header>

        {/* Navegación para móviles */}
        <nav className="flex gap-2 overflow-x-auto border-b border-slate-800 p-3 md:hidden">
          {Object.entries(pageInfo).map(([path, info]) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              className={({ isActive }) =>
                `shrink-0 rounded-lg px-3 py-2 text-sm ${
                  isActive
                    ? 'bg-emerald-400/10 text-emerald-400'
                    : 'text-slate-400'
                }`
              }
            >
              {info.label}
            </NavLink>
          ))}
        </nav>

        <main className="mx-auto max-w-7xl px-6 py-8">
          <Outlet />
        </main>

      </div>

    </div>
  )
}

export default MainLayout