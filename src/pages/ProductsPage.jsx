import {
  useContext,
  useState,
  useEffect
} from "react"

import Navbar
from "../components/Navbar"

import {
  StoreContext
} from "../context/StoreContext"

import {

  addProductToDB,
  subscribeProducts,

  deleteProductFromDB,
  updateProductPriceInDB

} from "../firebase/firebase"

function ProductsPage() {

  const {

    currentUser,

    products,
    setProducts

  } = useContext(StoreContext)

  // STATES

  const [productName,
    setProductName] =
    useState("")

  const [productPrice,
    setProductPrice] =
    useState("")
const [productStock,
  setProductStock] =
  useState("")
  // REALTIME PRODUCT LISTENER

  useEffect(() => {

    if (!currentUser) return

    const unsubscribe =

      subscribeProducts(

        currentUser.mobile,

        (products) => {

          setProducts(products)
        }
      )

    return () => unsubscribe()

  }, [currentUser])

  // ADD / UPDATE PRODUCT

  const addProduct =
    async () => {

      // VALIDATION

      if (
        !productName.trim() ||
       !productPrice ||
!productStock
      ) {

        alert(
          "Enter product details"
        )

        return
      }

      // CHECK DUPLICATE PRODUCT

      const existingProduct =
        products.find(

          (item) =>

            item.name
              .toLowerCase()

              ===

            productName
              .trim()
              .toLowerCase()
        )

      // UPDATE EXISTING PRODUCT PRICE

      if (existingProduct) {

        await updateProductPriceInDB(

          existingProduct.id,

          productPrice
        )

        alert(
          "Price Updated"
        )
      }

      // ADD NEW PRODUCT

      else {

        const newProduct = {

          name:
            productName.trim(),

         price:
  Number(productPrice),

stock:
  Number(productStock)
        }

        await addProductToDB(

          newProduct,

          currentUser.mobile
        )

        alert(
          "Product Added"
        )
      }

      // CLEAR INPUTS

      setProductName("")
      setProductPrice("")
      setProductStock("")
    }

  // DELETE PRODUCT

  const deleteProduct =
    async (productId) => {

      const confirmDelete =
        window.confirm(
          "Delete this product?"
        )

      if (!confirmDelete) return

      await deleteProductFromDB(
        productId
      )
    }

  // UPDATE PRICE LIVE

  const updateProductPrice =
    async (
      productId,
      newPrice
    ) => {

      if (!newPrice) return

      await updateProductPriceInDB(

        productId,

        newPrice
      )
    }

  return (

    <div className="page">

      <Navbar />

      <h1>
        Manage Products
      </h1>

      {/* ADD PRODUCT */}

      <div className="product-box">

        <input
          type="text"
          placeholder="Product Name"

          value={productName}

          onChange={(e) =>

            setProductName(
              e.target.value
            )
          }
        />

<input
  type="number"
  placeholder="Stock Quantity"

  value={productStock}

  onChange={(e) =>

    setProductStock(
      e.target.value
    )
  }
/>
        <input
          type="number"
          placeholder="Price"

          value={productPrice}

          onChange={(e) =>

            setProductPrice(
              e.target.value
            )
          }
        />

        <button
          onClick={addProduct}
        >
          Save Product
        </button>

      </div>

      {/* PRODUCT LIST */}

      <div className="product-list-section">

        <h3>
          All Products
        </h3>

        {
          products.length === 0

            ? (

                <p>
                  No Products Added
                </p>

              )

            : (

                products.map(
                  (product) => (

                    <div

                      key={product.id}

                      className="product-row"
                    >

                     <div>

  <strong>
    {product.name}
  </strong>

  <p>

    Stock:

    {" "}

    {product.stock}

    {
      product.stock <= 5 &&

      " ⚠️ Low Stock"
    }

  </p>

</div>

                      <input
                        type="number"

                        value={product.price}

                        onChange={(e) =>

                          updateProductPrice(

                            product.id,

                            e.target.value
                          )
                        }
                      />

                      <button

                        className="delete-btn"

                        onClick={() =>

                          deleteProduct(
                            product.id
                          )
                        }
                      >
                        Delete
                      </button>

                    </div>

                  )
                )
              )
        }

      </div>

    </div>

  )
}

export default ProductsPage