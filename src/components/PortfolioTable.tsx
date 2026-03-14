import { Stock } from "../types/stock"

interface Props {
  stocks: Stock[]
}

export default function PortfolioTable({ stocks }: Props) {

  const totalInvestment = stocks.reduce((sum, stock) => {
    return sum + stock.purchasePrice * stock.quantity
  }, 0)

  return (
    <div className="overflow-x-auto">
      <table className="min-w-[1000px] w-full border border-gray-200 rounded-lg overflow-hidden">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            <th className="p-3 border">Stock</th>
            <th className="p-3 border">Purchase Price</th>
            <th className="p-3 border">Quantity</th>
            <th className="p-3 border">Investment</th>
            <th className="p-3 border">Portfolio %</th>
            <th className="p-3 border">CMP</th>
            <th className="p-3 border">P/E Ratio</th>
            <th className="p-3 border">Latest Earnings</th>
            <th className="p-3 border">Present Value</th>
            <th className="p-3 border">Gain / Loss</th>
            <th className="p-3 border">Exchange</th>
            <th className="p-3 border">Sector</th>
          </tr>
        </thead>

        <tbody>
          {stocks.map((stock, index) => {

            const investment = stock.purchasePrice * stock.quantity
            const presentValue = (stock.cmp ?? 0) * stock.quantity
            const gainLoss = presentValue - investment
            const portfolioPercent = ((investment / totalInvestment) * 100).toFixed(2)

            return (
              <tr key={index} className="text-center hover:bg-gray-50 transition">
                <td className="p-3 border">{stock.name}</td>
                <td className="p-3 border">{stock.purchasePrice}</td>
                <td className="p-3 border">{stock.quantity}</td>
                <td className="p-3 border">{investment}</td>
                <td className="p-3 border">{portfolioPercent}%</td>

                <td className="p-3 border">{stock.cmp ?? "Loading..."}</td>
                <td className="p-3 border">{stock.peRatio ? stock.peRatio.toFixed(2) : "-"}</td>
                <td className="p-3 border">{stock.latestEarnings ?? "-"}</td>

                <td className="p-3 border">{presentValue}</td>

                <td
                  className={`p-3 border font-semibold ${
                    gainLoss >= 0 ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {gainLoss}
                </td>

                <td className="p-3 border">{stock.exchange}</td>
                <td className="p-3 border">{stock.sector}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}