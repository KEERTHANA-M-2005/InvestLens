import { Stock } from "../types/stock"

export const portfolio: Stock[] = [
  {
    name: "TCS",
    symbol: "TCS.NS",
    purchasePrice: 3200,
    quantity: 10,
    exchange: "NSE",
    sector: "Technology"
  },
  {
    name: "HDFC Bank",
    symbol: "HDFCBANK.NS",
    purchasePrice: 1500,
    quantity: 20,
    exchange: "NSE",
    sector: "Financials"
  },
  {
    name: "Infosys",
    symbol: "INFY.NS",
    purchasePrice: 1400,
    quantity: 15,
    exchange: "NSE",
    sector: "Technology"
  }
]