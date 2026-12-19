
import { useState } from 'react'
import {
  Heart,
  Headphones,
  Smartphone,
  Monitor,
  Package,
  Zap,
} from 'lucide-react'

import type { Product } from '../types/product'
import { getDiscount, formatPrice } from '../types/product'

interface ProductCardProps {
  product: Product
}

function ProductCard({ product }: ProductCardProps) {
  const [favorite, setFavorite] = useState(false)

  const discount = getDiscount(product)
  const extraordinary = discount >= 40

  const ProductIcon =
    product.category === 'Audífonos'
      ? Headphones
      : product.category === 'Celulares'
        ? Smartphone
        : product.category === 'Monitores'
          ? Monitor
          : Package

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-800 bg-[#111b28] transition duration-300 hover:-translate-y-1 hover:border-emerald-500/50">

      <div className="relative m-4 flex h-48 items-center justify-center rounded-xl bg-slate-800/60">

        {discount > 0 && (
          <span className="absolute left-3 top-3 rounded-lg bg-emerald-400/15 px-3 py-1 text-sm font-bold text-emerald-400">
            -{discount}%
          </span>
        )}

        <button
          type="button"
          aria-label="Marcar como favorito"
          aria-pressed={favorite}
          onClick={() => setFavorite(!favorite)}
          className="absolute right-3 top-3 rounded-full bg-slate-900 p-2"
        >
          <Heart
            size={20}
            className={
              favorite
                ? 'fill-red-500 text-red-500'
                : 'text-slate-400'
            }
          />
        </button>

        <ProductIcon size={85} className="text-slate-400" />

      </div>

      <div className="space-y-3 p-5 pt-0">

        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-400">
            {product.store}
          </span>

          <span className="text-xs text-slate-500">
            {product.category}
          </span>
        </div>

        <h3 className="text-lg font-semibold">
          {product.name}
        </h3>

        <p className="text-sm text-slate-500 line-through">
          {formatPrice(product.originalPrice)}
        </p>

        <p className="text-2xl font-bold text-emerald-400">
          {formatPrice(product.price)}
        </p>

        <p className="text-sm text-slate-400">
          Ahorra {formatPrice(
            Math.max(0, product.originalPrice - product.price)
          )}
        </p>

        {extraordinary && (
          <div className="flex items-center gap-2 rounded-lg bg-amber-400/10 p-3 text-xs font-medium text-amber-400">
            <Zap size={16} />
            Oferta extraordinaria
          </div>
        )}

      </div>

    </article>
  )
}

export default ProductCard
