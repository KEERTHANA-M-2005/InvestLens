export interface Stock {
  name: string
  symbol: string
  purchasePrice: number
  quantity: number
  exchange: string
  sector: string
  cmp?: number
  peRatio?: number
  latestEarnings?: number
}