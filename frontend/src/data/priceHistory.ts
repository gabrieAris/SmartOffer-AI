
export interface PriceRecord {
  date: string
  price: number
}

function buildHistory(prices: number[]): PriceRecord[] {
  const formatter = new Intl.DateTimeFormat('es-MX', {
    day: '2-digit',
    month: 'short',
    timeZone: 'UTC',
  })

  return prices.map((price, index) => ({
    date: formatter.format(
      new Date(Date.UTC(2026, 10, 18 + index))
    ),
    price,
  }))
}

export const priceHistoryByProduct: Record<number, PriceRecord[]> = {

  // Sony WH-1000XM5
  1: buildHistory([
    8499, 8399, 8499, 8299, 8199,
    8299, 7999, 8099, 7999, 7899,
    7999, 7899, 7799, 7999, 7899,
    7999, 7999, 7799, 7499, 7699,
    6999, 6499, 6799, 5999, 6199,
    5499, 4999, 5199, 4599, 4299,
  ]),

  // Samsung Galaxy
  2: buildHistory([
    14999, 14999, 14599, 13999, 14599,
    13999, 13999, 13599, 13999, 12999,
    13599, 12999, 12499, 12999, 11999,
    12499, 11999, 11599, 11999, 10999,
    11599, 10999, 10499, 9999, 10499,
    9999, 9799, 9599, 9299, 8999,
  ]),

  // Monitor Gaming
  3: buildHistory([
    4599, 4499, 4599, 4399, 4499,
    4299, 4399, 4199, 4299, 3999,
    4099, 3999, 3799, 3999, 3899,
    3799, 3699, 3499, 3599, 3399,
    3299, 3099, 3199, 2999, 3099,
    2899, 2799, 2699, 2599, 2499,
  ]),
}

export const priceHistory = priceHistoryByProduct[1]
