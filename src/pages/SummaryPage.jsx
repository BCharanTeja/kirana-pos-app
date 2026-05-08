import {
  useContext
} from "react"

import Navbar
from "../components/Navbar"

import {
  StoreContext
} from "../context/StoreContext"

import {

  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer

} from "recharts"

function SummaryPage() {

  const {

    billHistory

  } = useContext(StoreContext)

  // TOTAL SALES

  const totalSales =

    billHistory.reduce(

      (total, bill) =>

        total + bill.total,

      0
    )

  // TOTAL BILLS

  const totalBills =
    billHistory.length

  // DAILY DATA

  const salesMap = {}

  billHistory.forEach((bill) => {

    const date =

      new Date(
        bill.date
      ).toLocaleDateString()

    if (!salesMap[date]) {

      salesMap[date] = 0
    }

    salesMap[date] += bill.total
  })

  const chartData =

    Object.keys(salesMap).map(

      (date) => ({

        date,

        sales:
          salesMap[date]
      })
    )

  return (

    <div className="page">

      <Navbar />

      <h1>
        Sales Summary
      </h1>

      {/* STATS */}

      <div className="dashboard-grid">

        <div className="dashboard-card">

          <h2>
            ₹{totalSales}
          </h2>

          <p>
            Total Revenue
          </p>

        </div>

        <div className="dashboard-card">

          <h2>
            {totalBills}
          </h2>

          <p>
            Total Bills
          </p>

        </div>

      </div>

      {/* CHART */}

      <div className="chart-card">

        <h3>
          Daily Sales
        </h3>

        <ResponsiveContainer
          width="100%"
          height={300}
        >

          <LineChart
            data={chartData}
          >

            <XAxis dataKey="date" />

            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="sales"
              stroke="#2563eb"
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

    </div>

  )
}

export default SummaryPage