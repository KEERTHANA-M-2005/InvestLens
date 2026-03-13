import { NextResponse } from "next/server"
import YahooFinance from "yahoo-finance2"

export const runtime = "nodejs"

const yahooFinance = new YahooFinance()

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const symbol = searchParams.get("symbol")

    if (!symbol) {
      return NextResponse.json({ error: "Symbol required" })
    }

    const quote: any = await yahooFinance.quote(symbol)

    return NextResponse.json({
      price: quote.regularMarketPrice ?? null,
      peRatio: quote.trailingPE ?? null,
      earnings: quote.epsTrailingTwelveMonths ?? null
    })

  } catch (error) {
    console.error("Stock API error:", error)

    return NextResponse.json({
      error: "Failed to fetch stock data"
    })
  }
}