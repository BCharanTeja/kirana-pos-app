import {
  useContext,
  useState,
  useRef
} from "react"
import { toast }
from "react-toastify"

import Navbar
from "../components/Navbar"

import html2canvas
from "html2canvas"

import jsPDF
from "jspdf"

import {

  addBillToDB,
  reduceStockInDB

} from "../firebase/firebase"

import {
  StoreContext
} from "../context/StoreContext"

import ReceiptSection
from "../components/ReceiptSection"

function BillingPage() {

  const {

    products,

    currentUser,

    billItems,
    setBillItems,

    billHistory,
    setBillHistory

  } = useContext(StoreContext)

  // STATES

  const [selectedItem,
    setSelectedItem] =
    useState("")

  const [price,
    setPrice] =
    useState("")

  const [quantity,
    setQuantity] =
    useState("")

  const [customerName,
    setCustomerName] =
    useState("")

  const [customerPlace,
    setCustomerPlace] =
    useState("")

  const [loading,
    setLoading] =
    useState(false)

  // REFS

  const quantityInputRef =
    useRef(null)

  const searchInputRef =
    useRef(null)

  const receiptRef =
    useRef(null)

  // SEARCH

  const handleSearch = (e) => {

    const value =
      e.target.value

    setSelectedItem(value)

    const product =
      products.find(

        (item) =>

          item.name
            .toLowerCase()

            ===

          value
            .toLowerCase()
      )

    if (product) {

      setPrice(product.price)
    }

    else {

      setPrice("")
    }
  }

  // ADD TO BILL

  const addToBill = () => {

    if (
      !selectedItem ||
      !price ||
      !quantity
    ) {

     toast.warning("Enter Complete Details")

      return
    }

    const product =
      products.find(

        (item) =>

          item.name ===
          selectedItem
      )

    if (!product) {
toast.warning("Product not found")

      return
    }

    // STOCK VALIDATION

    if (
      Number(quantity) >
      product.stock
    ) {

      
      toast.warning("Insufficient stock")

      return
    }

    const totalPrice =

      Number(price) *

      Number(quantity)

    const newItem = {

      name:
        selectedItem,

      price:
        Number(price),

      quantity:
        Number(quantity),

      total:
        totalPrice
    }

    setBillItems([

      ...billItems,

      newItem
    ])

    // CLEAR INPUTS

    setSelectedItem("")
    setPrice("")
    setQuantity("")

    // FOCUS BACK

    setTimeout(() => {

      searchInputRef.current.focus()

    }, 100)
  }

  // DELETE ITEM

  const deleteItem =
    (indexToDelete) => {

      const updatedItems =

        billItems.filter(

          (_, index) =>

            index !==
            indexToDelete
        )

      setBillItems(updatedItems)
    }

  // GRAND TOTAL

  const grandTotal =

    billItems.reduce(

      (total, item) =>

        total + item.total,

      0
    )

  // COMPLETE BILL

  const completeBill =
    async () => {

      // PREVENT MULTIPLE CLICKS

      if (loading) return

      if (
        billItems.length === 0
      ) {

        toast.warning("No Iteams in the Bill")
        return
      }

      setLoading(true)

      try {

        const newBill = {

          id: Date.now(),

          customerName,

          customerPlace,

          date:
            new Date()
              .toLocaleString(),

          items:
            billItems,

          total:
            grandTotal
        }

        // SAVE BILL

        await addBillToDB(

          newBill,

          currentUser.mobile
        )

        // REDUCE STOCK

        for (const item of billItems) {

          const product =
            products.find(

              (p) =>

                p.name ===
                item.name
            )

          if (product) {

            await reduceStockInDB(

              product.id,

              item.quantity,

              product.stock
            )
          }
        }

        // UPDATE LOCAL STATE

        setBillHistory([

          newBill,

          ...billHistory
        ])

        // CLEAR BILL

        setBillItems([])

        setCustomerName("")
        setCustomerPlace("")

        toast.success("Bill Saved")
      }

      catch (error) {

        console.log(error)

       toast.error("Failed to save Bill")
      }

      finally {

        setLoading(false)
      }
    }

  // SHARE RECEIPT

  const sendWhatsApp =
    async () => {

      try {

        const canvas =

          await html2canvas(

            receiptRef.current
          )

        canvas.toBlob(

          async (blob) => {

            const file =
              new File(

                [blob],

                "receipt.png",

                {
                  type:
                    "image/png"
                }
              )

            if (
              navigator.share
            ) {

              await navigator.share({

                title:
                  "Kirana Receipt",

                files:
                  [file]
              })
            }

            else {

             toast.warning( "Sharing not supported")
            }
          }
        )

      }

      catch (error) {

        console.log(error)
      }
    }

  // DOWNLOAD PDF

  const downloadPDF =
    async () => {

      try {

        const canvas =

          await html2canvas(

            receiptRef.current
          )

        const imgData =

          canvas.toDataURL(
            "image/png"
          )

        const pdf =
          new jsPDF()

        const imgWidth =
          190

        const imgHeight =

          canvas.height *
          imgWidth /

          canvas.width

        pdf.addImage(

          imgData,

          "PNG",

          10,

          10,

          imgWidth,

          imgHeight
        )

        pdf.save(
          "bill.pdf"
        )

      }

      catch (error) {

        console.log(error)

       
        toast.warning( "PDF download failed")
      }
    }

  return (

    <div className="page">

      <Navbar />

      <h1>
        New Bill
      </h1>

      {/* BILLING */}

      <div className="billing-section">

        {/* SEARCH */}

        <input
          type="text"

          ref={searchInputRef}

          placeholder="Search Item"

          value={selectedItem}

          onChange={handleSearch}
        />

        {/* SUGGESTIONS */}

        <div className="suggestions">

          {
            selectedItem.length > 0 &&

            products

              .filter((product) =>

                product.name
                  .toLowerCase()

                  .includes(

                    selectedItem
                      .toLowerCase()
                  )
              )

              .map((product, index) => (

                <div

                  key={index}

                  className="suggestion-item"

                  onClick={() => {

                    setSelectedItem(
                      product.name
                    )

                    setPrice(
                      product.price
                    )

                    setTimeout(() => {

                      quantityInputRef
                        .current
                        .focus()

                    }, 100)
                  }}
                >

                  {product.name}

                </div>
              ))
          }

        </div>

        {/* PRICE */}

        <input
          type="number"

          placeholder="Price"

          value={price}

          readOnly
        />

        {/* STOCK */}

        <p>

          Available Stock:

          {" "}

          {
            products.find(

              (item) =>

                item.name ===
                selectedItem
            )?.stock || 0
          }

        </p>

        {/* QUANTITY */}

        <input
          type="number"

          ref={quantityInputRef}

          placeholder="Quantity"

          value={quantity}

          onChange={(e) =>

            setQuantity(
              e.target.value
            )
          }

          onKeyDown={(e) => {

            if (
              e.key === "Enter"
            ) {

              addToBill()
            }
          }}
        />

        {/* CUSTOMER */}

        <input
          type="text"

          placeholder="Customer Name"

          value={customerName}

          onChange={(e) =>

            setCustomerName(
              e.target.value
            )
          }
        />

        <input
          type="text"

          placeholder="Customer Place"

          value={customerPlace}

          onChange={(e) =>

            setCustomerPlace(
              e.target.value
            )
          }
        />

        {/* ADD BUTTON */}

        <button
          onClick={addToBill}
        >
          Add To Bill
        </button>

      </div>

      {/* ACTIONS */}

      <button

        className="whatsapp-btn"

        onClick={sendWhatsApp}
      >
        Share Receipt
      </button>

      <button

        className="pdf-btn"

        onClick={downloadPDF}
      >
        Download PDF
      </button>

      <button

        disabled={loading}

        className="complete-btn"

        onClick={completeBill}
      >

        {
          loading

            ? "Saving Bill..."

            : "Complete Bill"
        }

      </button>

      {/* RECEIPT */}

      <ReceiptSection

        customerName={
          customerName
        }

        customerPlace={
          customerPlace
        }

        billItems={
          billItems
        }

        currentUser={
          currentUser
        }

        grandTotal={
          grandTotal
        }

        deleteItem={
          deleteItem
        }

        receiptRef={
          receiptRef
        }

      />

    </div>
  )
}

export default BillingPage