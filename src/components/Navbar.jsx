import {
  Link,
  useLocation
} from "react-router-dom"

function Navbar() {

  const location =
    useLocation()

  return (

    <div className="bottom-navbar">

      {/* DASHBOARD */}

      <Link to="/dashboard">

        <button
          className={
            location.pathname ===
            "/dashboard"

              ? "active-nav"

              : ""
          }
        >
          🏠
          <br />
          Home
        </button>

      </Link>

      {/* BILLING */}

      <Link to="/billing">

        <button
          className={
            location.pathname ===
            "/billing"

              ? "active-nav"

              : ""
          }
        >
          🧾
          <br />
          Bills
        </button>

      </Link>

      {/* PRODUCTS */}

      <Link to="/products">

        <button
          className={
            location.pathname ===
            "/products"

              ? "active-nav"

              : ""
          }
        >
          📦
          <br />
          Products
        </button>

      </Link>

      {/* SUMMARY */}

      <Link to="/summary">

        <button
          className={
            location.pathname ===
            "/summary"

              ? "active-nav"

              : ""
          }
        >
          📊
          <br />
          Summary
        </button>

      </Link>

      {/* PROFILE */}

      <Link to="/profile">

        <button
          className={
            location.pathname ===
            "/profile"

              ? "active-nav"

              : ""
          }
        >
          👤
          <br />
          Profile
        </button>

      </Link>

    </div>

  )
}

export default Navbar