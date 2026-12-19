import { Search, SearchX, X } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'

import ProductCard from '../components/ProductCard'
import { products } from '../data/products'

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
}

function Explore() {
  const [searchParams, setSearchParams] = useSearchParams()

  const query = searchParams.get('q') || ''

  const searchWords = normalizeText(query)
    .split(/\s+/)
    .filter(Boolean)

  // Filtrar productos
  const filteredProducts = products.filter((product) => {

    const productText = normalizeText(
      `${product.name} ${product.store} ${product.category}`
    )

    return searchWords.every((word) =>
      productText.includes(word)
    )
  })

  // Actualizar búsqueda y URL
  function updateSearch(value: string) {
    const params = new URLSearchParams(searchParams)

    if (value) {
      params.set('q', value)
    } else {
      params.delete('q')
    }

    setSearchParams(params, { replace: true })
  }

  return (
    <div className="space-y-8">

      {/* Buscador */}
      <section className="rounded-2xl border border-slate-800 bg-[#111b28] p-6">

        <h2 className="text-2xl font-bold">
          Encuentra tu próxima compra
        </h2>

        <p className="mt-2 text-sm text-slate-400">
          Busca productos por nombre, tienda o categoría.
        </p>

        <div className="mt-6 flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 focus-within:border-emerald-400">

          <Search className="shrink-0 text-slate-400" />

          <input
            type="search"
            aria-label="Buscar productos"
            placeholder="Ej. Monitor, Sony, Amazon..."
            value={query}
            onChange={(event) =>
              updateSearch(event.target.value)
            }
            className="min-w-0 flex-1 bg-transparent text-white outline-none"
          />

          {query && (
            <button
              type="button"
              aria-label="Limpiar búsqueda"
              onClick={() => updateSearch('')}
              className="text-slate-400 transition hover:text-white"
            >
              <X size={20} />
            </button>
          )}

        </div>

      </section>

      {/* Número de resultados */}
      <div className="flex flex-wrap items-center justify-between gap-3">

        <div>

          <h2 className="text-xl font-bold">
            {query.trim()
              ? `Resultados para "${query.trim()}"`
              : 'Todos los productos'}
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            {filteredProducts.length}{' '}
            {filteredProducts.length === 1
              ? 'producto encontrado'
              : 'productos encontrados'}
          </p>

        </div>

        <span className="rounded-lg bg-emerald-400/10 px-3 py-2 text-xs font-medium text-emerald-400">
          Catálogo de demostración
        </span>

      </div>

      {/* Resultados */}
      {filteredProducts.length > 0 ? (

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">

          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>

      ) : (

        /* Sin resultados */
        <div className="flex flex-col items-center rounded-2xl border border-slate-800 bg-[#111b28] px-6 py-16 text-center">

          <SearchX size={60} className="text-slate-600" />

          <h3 className="mt-5 text-xl font-semibold">
            No encontramos productos
          </h3>

          <p className="mt-2 text-sm text-slate-400">
            Intenta buscar con otras palabras.
          </p>

          <button
            type="button"
            onClick={() => updateSearch('')}
            className="mt-6 rounded-xl bg-emerald-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-emerald-300"
          >
            Ver todos los productos
          </button>

        </div>

      )}

    </div>
  )
}

export default Explore