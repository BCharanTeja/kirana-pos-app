function SalesSummary({
  billHistory
}) {

  // TODAY DATE

  const today =
    new Date().toLocaleDateString()

  // FILTER TODAY BILLS

  const todayBills =
    billHistory.filter((bill) =>
      bill.date.includes(today)
    )

  // TOTAL SALES

  const todaySales =
    todayBills.reduce(
      (total, bill) =>
        total + bill.total,
      0
    )

  return (

    <div className="summary-section">

      <h2>Today's Summary</h2>

      <div className="summary-card">

        <h3>
          ₹{todaySales}
        </h3>

        <p>
          Today's Sales
        </p>

      </div>

      <div className="summary-card">

        <h3>
          {todayBills.length}
        </h3>

        <p>
          Total Bills
        </p>

      </div>

    </div>

  )
}

export default SalesSummary