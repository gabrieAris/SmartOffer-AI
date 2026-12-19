
import { Flame } from 'lucide-react'
import ProductCard from './ProductCard'
import { products } from '../data/products'

function FeaturedDeals() {
  return (
    <section className="mt-10">

      <div className="mb-6 flex items-center gap-3">

        <Flame size={28} className="text-orange-400" />

        <div>
          <h2 className="text-xl font-bold">
            Ofertas destacadas
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Descubre oportunidades de ahorro.
          </p>
        </div>

      </div>

      <p className="mb-4 text-xs text-slate-500">
        Productos y precios de demostración.
      </p>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>

    </section>
  )
}

export default FeaturedDeals
