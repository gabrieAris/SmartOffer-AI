
import { Tag, Zap, Wallet } from 'lucide-react'
import { products } from '../data/products'
import { getDiscount, formatPrice } from '../types/product'

function StatsCards() {
  const activeOffers = products.filter(
    product => product.price < product.originalPrice
  )

  const extraordinaryOffers = products.filter(
    product => getDiscount(product) >= 40
  )

  const totalSavings = activeOffers.reduce(
    (total, product) =>
      total + product.originalPrice - product.price,
    0
  )

  const stats = [
    {
      title: 'Ofertas activas',
      value: activeOffers.length,
      icon: Tag,
      color: 'text-emerald-400',
      background: 'bg-emerald-400/10',
    },
    {
      title: 'Ofertas extraordinarias',
      value: extraordinaryOffers.length,
      icon: Zap,
      color: 'text-amber-400',
      background: 'bg-amber-400/10',
    },
    {
      title: 'Ahorro potencial',
      value: formatPrice(totalSavings),
      icon: Wallet,
      color: 'text-blue-400',
      background: 'bg-blue-400/10',
    },
  ]

  return (
    <section className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {stats.map(stat => (
        <article
          key={stat.title}
          className="rounded-2xl border border-slate-800 bg-[#111b28] p-6 transition hover:border-slate-600"
        >
          <div
            className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${stat.background}`}
          >
            <stat.icon className={stat.color} size={24} />
          </div>

          <p className="text-sm text-slate-400">
            {stat.title}
          </p>

          <h3 className="mt-2 text-3xl font-bold">
            {stat.value}
          </h3>

          <p className="mt-3 text-xs text-slate-500">
            Datos de demostración
          </p>
        </article>
      ))}
    </section>
  )
}

export default StatsCards
