"use client"

import { useEffect, useState } from "react"
import PortfolioTable from "../components/PortfolioTable"
import SectorSummary from "../components/SectorSummary"
import { portfolio } from "../data/portfolio"
import { Stock } from "../types/stock"

export default function Home() {
  const [stocks, setStocks] = useState<Stock[]>(portfolio)

  useEffect(() => {
    async function fetchPrices() {
      const updatedStocks = await Promise.all(
        portfolio.map(async (stock) => {
          const symbol = stock.symbol

          const res = await fetch(`/api/stock?symbol=${symbol}`)
          const data = await res.json()

          return {
            ...stock,
            cmp: data.price ?? 0,
            peRatio: data.peRatio ?? null,
            latestEarnings: data.earnings ?? null
          }
        })
      )

      setStocks(updatedStocks)
    }

    fetchPrices()

    const interval = setInterval(() => {
      fetchPrices()
    }, 15000)

    return () => clearInterval(interval)

  }, [])

  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold mb-6">
        InvestLens Portfolio Dashboard
      </h1>

      <PortfolioTable stocks={stocks} />

      <SectorSummary stocks={stocks} />
    </main>
  )
}