function ReceiptSection({
  billItems,
  grandTotal,
  deleteItem,
  receiptRef,
  currentUser,
  customerName,
customerPlace
}) {

  return (

    <div
      className="table-section receipt-section"
      ref={receiptRef}
    >

      <div className="receipt-header">

        <h2>
  {currentUser?.shopName}
</h2>

       <p>
  {currentUser?.address}
</p>

        <p>
          Date: {new Date().toLocaleDateString()}
        </p>
        <p>
  Customer:
  {customerName || "Walk-in"}
</p>

<p>
  Place:
  {customerPlace || "-"}
</p>

      </div>

      <table>

        <thead>

          <tr>

            <th>Item</th>

            <th>Qty</th>

            <th>Rate</th>

            <th>Total</th>

            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {
            billItems.map((item, index) => (

              <tr key={index}>

                <td>{item.name}</td>

                <td>{item.quantity}</td>

                <td>₹{item.price}</td>

                <td>₹{item.total}</td>

                <td>

                  <button
                    className="delete-btn"
                    onClick={() => deleteItem(index)}
                  >
                    X
                  </button>

                </td>

              </tr>

            ))
          }

        </tbody>

      </table>

      <div className="receipt-total">

        <h2>
          Grand Total: ₹{grandTotal}
        </h2>

        <p>Thank You Visit Again</p>

      </div>

    </div>

  )
}

export default ReceiptSection