# InvestLens – Portfolio Dashboard

InvestLens is a **full-stack portfolio dashboard** that tracks stock investments and displays real-time market analytics.
It fetches live stock data and calculates financial metrics such as **portfolio value, gain/loss, and sector distribution**.

The project demonstrates **API integration, financial calculations, and dashboard UI development** using modern web technologies.

---

## Features

* Live **stock price fetching** using external financial APIs
* Portfolio analytics including:

  * Total Investment
  * Current Portfolio Value
  * Gain / Loss calculation
* Sector-wise investment summary
* Financial metrics:

  * P/E Ratio
  * Earnings data
* Automatic **data refresh every 15 seconds**
* Clean dashboard UI with responsive layout
* Full-stack implementation with backend API routes

---

## Tech Stack

**Frontend**

* Next.js
* React
* TypeScript
* Tailwind CSS

**Backend**

* Next.js API Routes (Node.js runtime)

**External Financial Data**

* Yahoo Finance (via `yahoo-finance2` library)

---

## Project Structure

src/
├── app/
│ ├── api/stock/route.ts
│ ├── page.tsx
│ └── layout.tsx
│
├── components/
│ ├── PortfolioTable.tsx
│ └── SectorSummary.tsx
│
├── data/
│ └── portfolio.ts
│
└── types/
└── stock.ts

---

## How It Works

1. The frontend loads the user’s portfolio data.
2. For each stock, the backend API calls the financial data provider.
3. The API returns:

   * Current Market Price (CMP)
   * P/E Ratio
   * Earnings data
4. The dashboard calculates:

   * Investment value
   * Current value
   * Gain / Loss
5. Data automatically refreshes every **15 seconds**.

---

## Key Financial Calculations

Investment Value

Purchase Price × Quantity

Present Value

Current Market Price × Quantity

Gain / Loss

Present Value − Investment Value

Portfolio Percentage

Investment / Total Investment × 100

---

## API Considerations

External financial data sources such as Yahoo Finance and Google Finance do not provide fully stable public APIs.
To retrieve financial data, the project uses an **unofficial library wrapper**, which fetches market data from Yahoo Finance.

Considerations handled in the implementation:

* **API limitations:** Unofficial APIs may change structure
* **Rate limiting:** Requests are spaced using refresh intervals
* **Data reliability:** Fallback values are used when data is unavailable

---

## Installation

Clone the repository

git clone https://github.com/KEERTHANA-M-2005/InvestLens.git

Navigate into the project

cd InvestLens

Install dependencies

npm install

Run the development server

npm run dev

Open in browser

http://localhost:3000

---

## Future Improvements

* Add portfolio performance charts
* Integrate additional financial data sources
* Support multiple portfolios
* Add user authentication

---
## Technical Documentation

A detailed explanation of the technical challenges encountered during the development of this project and the corresponding solutions can be found in the following document:

📄 Technical Document:  
[InvestLens Technical Documentation](./InvestLens_Document.pdf)
---
## Live Deployment

The application is deployed and accessible here:

🔗 https://invest-lens-gamma.vercel.app/
---

## Author

Developed as part of a **technical assignment for a full-stack developer interview**.
