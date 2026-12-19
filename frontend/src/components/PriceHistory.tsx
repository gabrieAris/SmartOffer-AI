
import { useState } from 'react'

import {
  ChartNoAxesCombined,
  TrendingDown,
  TrendingUp,
  Info,
} from 'lucide-react'

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

import { products } from '../data/products'
import { priceHistoryByProduct } from '../data/priceHistory'
import { formatPrice } from '../types/product'

function PriceHistory() {
  const [productId, setProductId] = useState(1)
  const [period, setPeriod] = useState(30)

  const history = priceHistoryByProduct[productId] || []

  const filteredHistory = history.slice(-period)

  const prices = filteredHistory.map(item => item.price)

  const currentPrice = prices[prices.length - 1] ?? 0
  const initialPrice = prices[0] ?? 0

  const maximumPrice = prices.length
    ? Math.max(...prices)
    : 0

  const minimumPrice = prices.length
    ? Math.min(...prices)
    : 0

  const averagePrice = prices.length
    ? prices.reduce((total, price) => total + price, 0) /
      prices.length
    : 0

  const variation = initialPrice > 0
    ? ((currentPrice - initialPrice) / initialPrice) * 100
    : 0

  const stats = [
    {
      label: 'Último precio registrado',
      value: currentPrice,
      color: 'text-emerald-400',
    },
    {
      label: 'Precio máximo',
      value: maximumPrice,
      color: 'text-white',
    },
    {
      label: 'Precio mínimo',
      value: minimumPrice,
      color: 'text-white',
    },
    {
      label: 'Precio promedio',
      value: averagePrice,
      color: 'text-blue-400',
    },
  ]

  return (
    <section className="mt-10 rounded-2xl border border-slate-800 bg-[#111b28] p-6">

      {/* Encabezado */}
      <div className="flex flex-wrap items-center justify-between gap-4">

        <div className="flex items-center gap-3">

          <ChartNoAxesCombined
            size={28}
            className="text-emerald-400"
          />

          <div>
            <h2 className="text-xl font-bold">
              Historial de precios
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Datos históricos de demostración
            </p>
          </div>

        </div>

        <select
          aria-label="Seleccionar producto"
          value={productId}
          onChange={event =>
            setProductId(Number(event.target.value))
          }
          className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none"
        >
          {products.map(product => (
            <option
              key={product.id}
              value={product.id}
            >
              {product.name}
            </option>
          ))}
        </select>

      </div>

      {/* Selector de periodo */}

      <div className="mt-6 flex flex-wrap gap-2">

        {[7, 14, 30].map(days => (
          <button
            key={days}
            type="button"
            aria-pressed={period === days}
            onClick={() => setPeriod(days)}
            className={`rounded-lg px-4 py-2 text-sm transition ${
              period === days
                ? 'bg-emerald-400/15 text-emerald-400'
                : 'bg-slate-800 text-slate-400'
            }`}
          >
            {days} días
          </button>
        ))}

      </div>

      {/* Estadísticas */}

      <div className="my-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {stats.map(stat => (
          <div
            key={stat.label}
            className="rounded-xl border border-slate-800 bg-slate-900/50 p-4"
          >

            <p className="text-sm text-slate-400">
              {stat.label}
            </p>

            <h3 className={`mt-2 text-2xl font-bold ${stat.color}`}>
              {formatPrice(stat.value)}
            </h3>

          </div>
        ))}

      </div>

      {/* Variación del precio */}

      <div className="mb-6 flex items-center gap-3">

        {variation <= 0 ? (
          <TrendingDown className="text-emerald-400" />
        ) : (
          <TrendingUp className="text-red-400" />
        )}

        <p className="text-sm text-slate-400">
          Variación durante el periodo:

          <span
            className={`ml-2 font-bold ${
              variation <= 0
                ? 'text-emerald-400'
                : 'text-red-400'
            }`}
          >
            {variation > 0 ? '+' : ''}
            {variation.toFixed(2)}%
          </span>

        </p>

      </div>

      {/* Gráfica */}

      <div className="h-80 w-full min-w-0">

        <ResponsiveContainer width="100%" height="100%">

          <AreaChart data={filteredHistory}>

            <defs>
              <linearGradient
                id="historyGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor="#34d399"
                  stopOpacity={0.35}
                />

                <stop
                  offset="95%"
                  stopColor="#34d399"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#253244"
              vertical={false}
            />

            <XAxis
              dataKey="date"
              stroke="#94a3b8"
              fontSize={12}
              minTickGap={20}
            />

            <YAxis
              stroke="#94a3b8"
              fontSize={12}
              tickFormatter={value => `$${value}`}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: '#0b1119',
                border: '1px solid #334155',
                borderRadius: '12px',
              }}
              labelStyle={{ color: '#ffffff' }}
              formatter={value => [
                formatPrice(Number(value)),
                'Precio',
              ]}
            />

            <Area
              type="linear"
              dataKey="price"
              stroke="#34d399"
              strokeWidth={3}
              fill="url(#historyGradient)"
              activeDot={{ r: 6 }}
            />

          </AreaChart>

        </ResponsiveContainer>

      </div>

      {/* Análisis del precio */}

      {prices.length > 0 && (
        <div className="mt-6 flex items-center gap-3 rounded-xl border border-emerald-900 bg-emerald-400/10 p-4">

          <Info className="shrink-0 text-emerald-400" />

          <p className="text-sm text-emerald-400">

            {currentPrice === minimumPrice
              ? 'El último precio registrado es el más bajo del periodo seleccionado.'
              : currentPrice < averagePrice
                ? 'El último precio está por debajo del promedio histórico del periodo.'
                : 'El último precio es igual o superior al promedio histórico del periodo.'}

          </p>

        </div>
      )}

    </section>
  )
}

export default PriceHistory
