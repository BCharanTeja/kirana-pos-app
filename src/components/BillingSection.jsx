function BillingSection({
  selectedItem,
  handleSearch,
  products,
  setSelectedItem,
  setPrice,
  quantityInputRef,
  price,
  quantity,
  setQuantity,
  addToBill,
  searchInputRef
}) {

  return (

    <div className="billing-section">

      <h3>Create Bill</h3>

      <input
        type="text"
        ref={searchInputRef}
        placeholder="Search Item"
        value={selectedItem}
        onChange={handleSearch}
      />

      <div className="suggestions">

        {
          selectedItem.length > 0 &&

          products
            .filter((product) =>
              product.name
                .toLowerCase()
                .includes(selectedItem.toLowerCase())
            )

            .map((product, index) => (

              <div
                key={index}
                className="suggestion-item"

                onClick={() => {

                  setSelectedItem(product.name)

                  setPrice(product.price)

                  setTimeout(() => {
                    quantityInputRef.current.focus()
                  }, 100)

                }}
              >

                {product.name}

              </div>

            ))
        }

      </div>

      <input
        type="number"
        placeholder="Price"
        value={price}
        readOnly
      />

      <input
        type="number"
        ref={quantityInputRef}
        placeholder="Quantity"

        value={quantity}

        onChange={(e) =>
          setQuantity(e.target.value)
        }

        onKeyDown={(e) => {

          if (e.key === "Enter") {

            addToBill()

            setTimeout(() => {
              searchInputRef.current.focus()
            }, 100)

          }

        }}
      />

     
      <button onClick={addToBill}>
        Add To Bill
      </button>

    </div>

  )
}

export default BillingSection