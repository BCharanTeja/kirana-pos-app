function ProductForm({
  productName,
  setProductName,
  productPrice,
  setProductPrice,
  addProduct,
  setShowProducts,
  showProducts,
  grandTotal
}) {

  return (

    <div className="top-bar">

      <div className="product-box">

        <h3>Add Product</h3>

        <input
          type="text"
          placeholder="Product Name"
          value={productName}
          onChange={(e) =>
            setProductName(e.target.value)
          }
        />

        <input
          type="number"
          placeholder="Price"
          value={productPrice}
          onChange={(e) =>
            setProductPrice(e.target.value)
          }
        />

        <button onClick={addProduct}>
          Save
        </button>

        <button
          onClick={() =>
            setShowProducts(!showProducts)
          }
        >
          View Products
        </button>

      </div>

      <div className="total-display">

        <button
          className="print-btn"
          onClick={() => window.print()}
        >
          Print Bill
        </button>

        <h3>Sri Veerabhadra Kirana</h3>

        <h2>Total</h2>

        <h1>₹{grandTotal}</h1>

      </div>

    </div>

  )
}

export default ProductForm