
import { Search, Bell, CircleUserRound, Zap } from 'lucide-react'
import Sidebar from './components/Sidebar'
import StatsCards from './components/StatsCards'
import FeaturedDeals from './components/FeaturedDeals'
import PriceHistory from './components/PriceHistory'

function App() {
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
              Panel principal
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Encuentra las mejores oportunidades.
            </p>
          </div>

          <div className="flex items-center gap-5">

            <button type="button" aria-label="Notificaciones">
              <Bell className="text-slate-400 hover:text-emerald-400" />
            </button>

            <button type="button" aria-label="Perfil">
              <CircleUserRound
                size={30}
                className="text-slate-400 hover:text-emerald-400"
              />
            </button>

          </div>

        </header>

        <main className="mx-auto max-w-7xl px-6 py-8">

          {/* Buscador principal */}
          <section className="rounded-3xl border border-emerald-900 bg-emerald-950/30 p-8 md:p-12">

            <span className="text-sm font-semibold tracking-widest text-emerald-400">
              INTELIGENCIA ARTIFICIAL
            </span>

            <h2 className="mt-4 text-4xl font-bold md:text-5xl">
              Compra inteligente.

              <span className="block text-emerald-400">
                Ahorra más.
              </span>
            </h2>

            <p className="mt-4 text-slate-400">
              Encuentra, compara y descubre las mejores
              ofertas en un solo lugar.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 rounded-xl border border-slate-700 bg-slate-900 p-3">

              <Search className="text-slate-400" />

              <input
                type="search"
                aria-label="Buscar productos"
                placeholder="¿Qué producto estás buscando?"
                className="min-w-0 flex-1 bg-transparent outline-none"
              />

              <button
                type="button"
                className="rounded-lg bg-emerald-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-emerald-300"
              >
                Buscar
              </button>

            </div>

          </section>

          <StatsCards />  

          <FeaturedDeals />

          <PriceHistory />
          
        </main>

      </div>

    </div>
  )
}

export default App
