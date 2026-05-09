import {
  useContext,
  useState,
  useEffect
} from "react"

import Navbar
from "../components/Navbar"

import { toast }
from "react-toastify"

import {
  StoreContext
} from "../context/StoreContext"

import {

  addProductToDB,
  subscribeProducts,

  deleteProductFromDB,
  updateProductStockInDB,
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

  // REALTIME PRODUCTS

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

  // ADD PRODUCT

  const addProduct =
    async () => {

      // VALIDATION

      if (

        !productName.trim() ||

        !productPrice ||

        !productStock

      ) {

        toast.warning(
          "Enter product details"
        )

        return
      }

      // CHECK DUPLICATE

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

      // UPDATE EXISTING PRODUCT

      if (existingProduct) {

        await updateProductPriceInDB(

          existingProduct.id,

          productPrice
        )

        await updateProductStockInDB(

          existingProduct.id,

          productStock
        )

        toast.success(
          "Product Updated"
        )
      }

      // NEW PRODUCT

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

        toast.success(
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

      toast.success(
        "Product Deleted"
      )
    }

  // UPDATE PRICE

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

  // UPDATE STOCK

  const updateProductStock =
    async (
      productId,
      newStock
    ) => {

      if (newStock === "") return

      await updateProductStockInDB(

        productId,

        newStock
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

          placeholder="Price"

          value={productPrice}

          onChange={(e) =>

            setProductPrice(
              e.target.value
            )
          }
        />

        <input
          type="number"

          placeholder="Stock"

          value={productStock}

          onChange={(e) =>

            setProductStock(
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

                      {/* PRODUCT INFO */}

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

                      {/* PRICE */}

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

                      {/* STOCK */}

                      <input
                        type="number"

                        value={
                          product.stock || 0
                        }

                        onChange={(e) =>

                          updateProductStock(

                            product.id,

                            e.target.value
                          )
                        }
                      />

                      {/* DELETE */}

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