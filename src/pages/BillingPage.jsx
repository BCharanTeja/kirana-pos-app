import {
  useContext,
  useState,
  useRef
} from "react"
import Navbar from "../components/Navbar"
import html2canvas from "html2canvas"
import jsPDF from "jspdf"
import {

  addBillToDB,
  reduceStockInDB

} from "../firebase/firebase"

import { StoreContext }
from "../context/StoreContext"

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

  const [selectedItem, setSelectedItem] =
    useState("")

  const [price, setPrice] =
    useState("")

  const [quantity, setQuantity] =
    useState("")
const [customerName,
  setCustomerName] =
  useState("")

const [customerPlace,
  setCustomerPlace] =
  useState("")
  const quantityInputRef =
    useRef(null)

  const searchInputRef =
    useRef(null)

  const receiptRef =
    useRef(null)

  // SEARCH

  const handleSearch = (e) => {

    const value = e.target.value

    setSelectedItem(value)

    const product = products.find(

      (item) =>

        item.name.toLowerCase() ===
        value.toLowerCase()
    )

    if (product) {

      setPrice(product.price)

    }

    else {

      setPrice("")
    }
  }

  // ADD BILL ITEM

  const addToBill = () => {

    if (
      !selectedItem ||
      !price ||
      !quantity
    ) {
      return
    }

    const product =

  products.find(

    (item) =>

      item.name === selectedItem
  )

if (!product) {

  alert(
    "Product not found"
  )

  return
}

if (
  Number(quantity) >
  product.stock
) {

  alert(
    "Insufficient stock"
  )

  return
}

    const totalPrice =
      Number(price) *
      Number(quantity)

    const newItem = {

      name: selectedItem,

      price: Number(price),

      quantity: Number(quantity),

      total: totalPrice

    }

    setBillItems([
      ...billItems,
      newItem
    ])

    setSelectedItem("")
    setPrice("")
    setQuantity("")
setTimeout(() => {

  searchInputRef.current.focus()

}, 100)
    
  }

  // DELETE BILL ITEM

  const deleteItem =
    (indexToDelete) => {

      const updatedItems =
        billItems.filter(

          (_, index) =>

            index !== indexToDelete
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

  const completeBill =async () => {

    if (
      billItems.length === 0
    ) {

      alert(
        "No items in bill"
      )

      return
    }

    const newBill = {

      id: Date.now(),

      customerName,

      customerPlace,

      date:
        new Date()
          .toLocaleString(),

      items: billItems,

      total: grandTotal
    }

    // SAVE ONLINE

    await addBillToDB(

      newBill,

      currentUser.mobile
    )

    // UPDATE LOCAL STATE

    setBillHistory([

      newBill,

      ...billHistory
    ])

    // CLEAR BILL

    setBillItems([])

    setCustomerName("")
    setCustomerPlace("")

    for (const item of billItems) {

  const product =
    products.find(

      (p) =>

        p.name === item.name
    )

  if (product) {

    await reduceStockInDB(

      product.id,

      item.quantity,

      product.stock
    )
  }
}

    alert(
      "Bill Saved"
    )
  }

  // SHARE RECEIPT

  const sendWhatsApp = async () => {

    try {

      const canvas =
        await html2canvas(
          receiptRef.current
        )

      canvas.toBlob(async (blob) => {

        const file = new File(
          [blob],
          "receipt.png",

          {
            type: "image/png"
          }
        )

        if (navigator.share) {

          await navigator.share({

            title: "Kirana Receipt",

            files: [file]

          })

        }

        else {

          alert(
            "Sharing not supported"
          )

        }

      })

    }

    catch (error) {

      console.log(error)

    }

  }
const downloadPDF =
  async () => {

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

    const imgWidth = 190

    const pageHeight = 295

    const imgHeight =

      canvas.height *
      imgWidth /

      canvas.width

    let heightLeft =
      imgHeight

    let position = 0

    pdf.addImage(

      imgData,

      "PNG",

      10,

      position,

      imgWidth,

      imgHeight
    )

    heightLeft -= pageHeight

    while (heightLeft >= 0) {

      position =
        heightLeft -
        imgHeight

      pdf.addPage()

      pdf.addImage(

        imgData,

        "PNG",

        10,

        position,

        imgWidth,

        imgHeight
      )

      heightLeft -= pageHeight
    }

    pdf.save(
      "bill.pdf"
    )
  }
  return (

    <div className="page">
<Navbar />
      <h1>New Bill</h1>

      {/* SEARCH */}

      <div className="billing-section">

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

                    
                    setPrice(
                      product.price
                    )
                    setTimeout(() => {

  quantityInputRef.current.focus()

}, 100)
setSelectedItem(product.name)

                 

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

        {/* QUANTITY */}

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

  }

}}
        />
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
        <button onClick={addToBill}>
          Add To Bill
        </button>

      </div>

      {/* SHARE */}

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
      {/* COMPLETE */}

      <button
        className="complete-btn"
        onClick={completeBill}
      >
        Complete Bill
      </button>

      {/* RECEIPT */}

      <ReceiptSection
customerName={customerName}
customerPlace={customerPlace}
        billItems={billItems}
currentUser={currentUser}
        grandTotal={grandTotal}

        deleteItem={deleteItem}

        receiptRef={receiptRef}

      />

    </div>

  )
}

export default BillingPage