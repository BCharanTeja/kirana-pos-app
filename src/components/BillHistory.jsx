function BillHistory({
  billHistory
}) {

  return (

    <div className="history-section">

      <h2>Bill History</h2>

      {
        billHistory.length === 0
          ? (
              <p>No Bills Yet</p>
            )

          : (

              billHistory.map((bill) => (

                <div
                  key={bill.id}
                  className="history-card"
                >

                  <h3>
                    Bill #{bill.id}
                  </h3>

                  <p>
                    {bill.date}
                  </p>

                  <p>
                    Total: ₹{bill.total}
                  </p>

                  <hr />

                  {
                    bill.items.map(
                      (item, index) => (

                        <div
                          key={index}
                          className="history-item"
                        >

                          {item.name}
                          {" - "}
                          Qty:
                          {item.quantity}
                          {" - "}
                          ₹{item.total}

                        </div>

                      )
                    )
                  }

                </div>

              ))
            )
      }

    </div>

  )
}

export default BillHistory