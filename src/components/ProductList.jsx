function ProductList({
  showProducts,
  products,
  updateProductPrice,
  deleteProduct
}) {

  if (!showProducts) {
    return null
  }

  return (

    <div className="product-list-section">

      <h3>All Products</h3>

      {
        products.map((product, index) => (

          <div
            key={index}
            className="product-row"
          >

            <span>
              {product.name}
            </span>

            <input
              type="number"
              value={product.price}

              onChange={(e) =>
                updateProductPrice(
                  index,
                  e.target.value
                )
              }
            />

            <button
              className="delete-btn"

              onClick={() =>
                deleteProduct(index)
              }
            >
              Delete
            </button>

          </div>

        ))
      }

    </div>

  )
}

export default ProductList