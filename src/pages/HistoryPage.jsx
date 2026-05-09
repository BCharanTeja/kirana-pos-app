import {
  useContext,
  useState,
  useEffect
} from "react"

import Navbar
from "../components/Navbar"

import html2canvas
from "html2canvas"

import jsPDF
from "jspdf"

import {
  StoreContext
} from "../context/StoreContext"

import {
  subscribeBills
} from "../firebase/firebase"

function HistoryPage() {

  const {

    currentUser,

    billHistory,
    setBillHistory

  } = useContext(StoreContext)

  // SEARCH STATE

  const [search,
    setSearch] =
    useState("")

  // FETCH REALTIME BILLS

  useEffect(() => {

    if (!currentUser) return

    const unsubscribe =

      subscribeBills(

        currentUser.mobile,

        (bills) => {

          setBillHistory(bills)
        }
      )

    return () => unsubscribe()

  }, [currentUser])

  // SHARE BILL

  const shareBill =
    async (billId) => {

      try {

        const element =

          document.getElementById(
            billId
          )

        const canvas =

          await html2canvas(
            element
          )

        canvas.toBlob(

          async (blob) => {

            const file =
              new File(

                [blob],

                "bill.png",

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
                  "Kirana Bill",

                files:
                  [file]
              })
            }

            else {

              alert(
                "Sharing not supported"
              )
            }
          }
        )

      }

      catch (error) {

        console.log(error)
      }
    }

  // DOWNLOAD PDF

  const downloadBillPDF =
    async (bill) => {

      try {

        const element =

          document.getElementById(
            bill.id
          )

        const canvas =

          await html2canvas(
            element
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

        // CLEAN FILE NAME

        const cleanDate =

          bill.date

            .replaceAll("/", "-")

            .replaceAll(",", "")

            .replaceAll(":", "-")

        const fileName =

          `${
            bill.customerName ||

            "Customer"
          }_${
            cleanDate
          }_Bill.pdf`

        pdf.save(fileName)

      }

      catch (error) {

        console.log(error)
      }
    }

  // SEARCH FILTER

  const filteredBills =

    billHistory.filter((bill) => {

      const customer =

        bill.customerName
          ?.toLowerCase() || ""

      const place =

        bill.customerPlace
          ?.toLowerCase() || ""

      const date =

        bill.date
          ?.toLowerCase() || ""

      return (

        customer.includes(
          search.toLowerCase()
        ) ||

        place.includes(
          search.toLowerCase()
        ) ||

        date.includes(
          search.toLowerCase()
        )
      )
    })

  return (

    <div className="page">

      <Navbar />

      <h1>
        Past Bills
      </h1>

      {/* SEARCH */}

      <input
        type="text"

        placeholder="Search customer, place or date"

        value={search}

        onChange={(e) =>

          setSearch(
            e.target.value
          )
        }
      />

      {/* HISTORY */}

      {
        filteredBills.length === 0

          ? (

              <p>

                🧾 No Bills Yet

                <br />

                Start creating bills

              </p>

            )

          : (

              filteredBills.map((bill) => (

                <div

                  id={bill.id}

                  key={bill.id}

                  className="history-card"
                >

                  {/* ACTIONS */}

                  <div
                    className="history-actions"
                  >

                    <button

                      onClick={() =>

                        shareBill(
                          bill.id
                        )
                      }
                    >
                      Share
                    </button>

                    <button

                      onClick={() =>

                        downloadBillPDF(
                          bill
                        )
                      }
                    >
                      Download
                    </button>

                  </div>

                  {/* BILL DETAILS */}

                  <p>
                    {bill.date}
                  </p>

                  <p>

                    Customer:

                    {" "}

                    {
                      bill.customerName ||

                      "Walk-in"
                    }

                  </p>

                  <p>

                    Place:

                    {" "}

                    {
                      bill.customerPlace ||

                      "-"
                    }

                  </p>

                  <h2>
                    ₹{bill.total}
                  </h2>

                  <hr />

                  {/* ITEMS */}

                  {
                    bill.items.map(

                      (item, index) => (

                        <div

                          key={`${bill.id}-${index}`}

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

export default HistoryPage