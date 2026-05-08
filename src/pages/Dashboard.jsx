import {
  useContext
} from "react"

import {
  Link
} from "react-router-dom"

import Navbar
from "../components/Navbar"

import {
  StoreContext
} from "../context/StoreContext"

function Dashboard() {

  const {

    currentUser,

    products,

    billHistory

  } = useContext(StoreContext)

  // TODAY DATE

  const today =
    new Date()
      .toLocaleDateString()

  // TODAY BILLS

  const todayBills =

    billHistory.filter((bill) =>

      bill.date.includes(today)
    )

  // TODAY SALES

  const todaySales =

    todayBills.reduce(

      (total, bill) =>

        total + bill.total,

      0
    )

  // TOTAL SALES

  const totalSales =

    billHistory.reduce(

      (total, bill) =>

        total + bill.total,

      0
    )

  return (

    <div className="page">

      <Navbar />

      {/* WELCOME */}

      <div className="welcome-card">

        <h2>

          Hello,

          {" "}

          {
            currentUser?.shopName
          }

          👋

        </h2>

        <p>
          Manage your shop easily
        </p>

      </div>

      {/* STATS */}

      <div className="dashboard-grid">

        <div className="dashboard-card">

          <h2>
            ₹{todaySales}
          </h2>

          <p>
            Today's Sales
          </p>

        </div>

        <div className="dashboard-card">

          <h2>
            {todayBills.length}
          </h2>

          <p>
            Today's Bills
          </p>

        </div>

        <div className="dashboard-card">

          <h2>
            ₹{totalSales}
          </h2>

          <p>
            Total Revenue
          </p>

        </div>

        <div className="dashboard-card">

          <h2>
            {products.length}
          </h2>

          <p>
            Total Products
          </p>

        </div>

      </div>

      {/* QUICK ACTIONS */}

      <div className="dashboard-actions">

        <Link to="/billing">

          <button>
            ➕ New Bill
          </button>

        </Link>

        <Link to="/products">

          <button>
            📦 Products
          </button>

        </Link>

        <Link to="/history">

          <button>
            🧾 Bills
          </button>

        </Link>

        <Link to="/summary">

          <button>
            📊 Summary
          </button>

        </Link>

      </div>

      {/* RECENT BILLS */}

      <div className="recent-bills">

        <h3>
          Recent Bills
        </h3>

        {
          billHistory
            .slice(0, 5)

            .map((bill) => (

              <div

                key={bill.id}

                className="recent-bill-card"
              >

                <div>

                  <strong>

                    {
                      bill.customerName ||

                      "Walk-in"
                    }

                  </strong>

                  <p>
                    {bill.date}
                  </p>

                </div>

                <h3>
                  ₹{bill.total}
                </h3>

              </div>

            ))
        }

      </div>

    </div>

  )
}

export default Dashboard