import { Stock } from "../types/stock"

interface Props {
  stocks: Stock[]
}

export default function SectorSummary({ stocks }: Props) {

  const sectors: Record<string, any> = {}

  stocks.forEach((stock) => {
    const investment = stock.purchasePrice * stock.quantity
    const presentValue = (stock.cmp ?? 0) * stock.quantity
    const gainLoss = presentValue - investment

    if (!sectors[stock.sector]) {
      sectors[stock.sector] = {
        investment: 0,
        presentValue: 0,
        gainLoss: 0
      }
    }

    sectors[stock.sector].investment += investment
    sectors[stock.sector].presentValue += presentValue
    sectors[stock.sector].gainLoss += gainLoss
  })

  return (
    <div className="mt-8">

      <h2 className="text-lg sm:text-xl font-semibold mb-4">
        Sector Summary
      </h2>

      <div className="overflow-x-auto">
        <table className="min-w-[600px] w-full border border-gray-300">

          <thead className="bg-gray-200">
            <tr>
              <th className="p-2 border">Sector</th>
              <th className="p-2 border">Total Investment</th>
              <th className="p-2 border">Present Value</th>
              <th className="p-2 border">Gain / Loss</th>
            </tr>
          </thead>

          <tbody>
            {Object.entries(sectors).map(([sector, data]: any) => (
              <tr key={sector} className="text-center">
                <td className="p-2 border">{sector}</td>
                <td className="p-2 border">{data.investment}</td>
                <td className="p-2 border">{data.presentValue}</td>

                <td
                  className={`p-2 border font-semibold ${
                    data.gainLoss >= 0 ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {data.gainLoss}
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  )
}