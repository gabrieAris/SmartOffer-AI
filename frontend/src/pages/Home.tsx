import { Search } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

import StatsCards from '../components/StatsCards'
import FeaturedDeals from '../components/FeaturedDeals'
import PriceHistory from '../components/PriceHistory'

function Home() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  return (
    <>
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

        <form
          onSubmit={(event) => {
            event.preventDefault()

            navigate(`/explorar?q=${encodeURIComponent(query.trim())}`)
          }}
          className="mt-8 flex flex-wrap items-center gap-3 rounded-xl border border-slate-700 bg-slate-900 p-3"
        >

          <Search className="text-slate-400" />

          <input
            type="search"
            aria-label="Buscar productos"
            placeholder="¿Qué producto estás buscando?"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="min-w-0 flex-1 bg-transparent outline-none"
          />

          <button
            type="submit"
            className="rounded-lg bg-emerald-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-emerald-300"
          >
            Buscar
          </button>

        </form>

      </section>

      <StatsCards />

      <FeaturedDeals />

      <PriceHistory />
    </>
  )
}

export default Home