
export interface Product {
  id: number
  name: string
  store: string
  category: string
  price: number
  originalPrice: number
}

export function getDiscount(product: Product): number {
  if (product.originalPrice <= 0) return 0

  return Math.max(
    0,
    Math.round(
      ((product.originalPrice - product.price) /
        product.originalPrice) * 100
    )
  )
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    maximumFractionDigits: 2,
  }).format(price)
}
