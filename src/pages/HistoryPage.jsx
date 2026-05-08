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

  // LOAD BILLS


  // FETCH ONLINE BILLS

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

  // FILTER SEARCH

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
Start creating bills
              </p>

            )

          : (

              filteredBills.map((bill) => (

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