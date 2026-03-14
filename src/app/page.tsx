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

  const totalInvestment = stocks.reduce(
    (sum, stock) => sum + stock.purchasePrice * stock.quantity,
    0
  )

  const currentValue = stocks.reduce(
    (sum, stock) => sum + (stock.cmp ?? 0) * stock.quantity,
    0
  )

  const totalGainLoss = currentValue - totalInvestment

  return (
    <main className="min-h-screen bg-gray-50 px-4 sm:px-8 lg:px-12 py-10">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-8 text-gray-800 text-center sm:text-left">
          InvestLens Portfolio Dashboard
        </h1>

        {/* Summary Cards */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">

          <div className="bg-white rounded-xl shadow-md p-6">
            <p className="text-gray-500 text-sm">Total Investment</p>
            <h2 className="text-xl sm:text-2xl font-bold">
              ₹{totalInvestment.toFixed(2)}
            </h2>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <p className="text-gray-500 text-sm">Current Value</p>
            <h2 className="text-xl sm:text-2xl font-bold">
              ₹{currentValue.toFixed(2)}
            </h2>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <p className="text-gray-500 text-sm">Total Gain / Loss</p>
            <h2
              className={`text-xl sm:text-2xl font-bold ${
                totalGainLoss >= 0 ? "text-green-600" : "text-red-600"
              }`}
            >
              ₹{totalGainLoss.toFixed(2)}
            </h2>
          </div>

        </div>

        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-10">
          <PortfolioTable stocks={stocks} />
        </div>

        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6">
          <SectorSummary stocks={stocks} />
        </div>

      </div>

    </main>
  )
}