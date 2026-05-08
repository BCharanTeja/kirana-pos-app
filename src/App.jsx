import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom"

import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"
import ProtectedRoute
from "./components/ProtectedRoute"
import BillingPage from "./pages/BillingPage"
import ProductsPage from "./pages/ProductsPage"
import HistoryPage from "./pages/HistoryPage"
import SummaryPage from "./pages/SummaryPage"
import ProfilePage from "./pages/ProfilePage"

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Login />}
        />
<Route
  path="/dashboard"

  element={

    <ProtectedRoute>

      <Dashboard />

    </ProtectedRoute>

  }
/>

        <Route
          path="/billing"
          element={
            <ProtectedRoute>

    <BillingPage />

    </ProtectedRoute>
          }
        />

        <Route
          path="/products"
          element={
             <ProtectedRoute>

   <ProductsPage />

    </ProtectedRoute>
          }
        />

        <Route
          path="/history"
          element={
            <ProtectedRoute>

  <HistoryPage />

    </ProtectedRoute>
          }
        />

        <Route
          path="/summary"
          element={
             <ProtectedRoute>

  <SummaryPage />

    </ProtectedRoute>
          }
        />
<Route
  path="/profile"
  element={
     <ProtectedRoute>

  <ProfilePage />

    </ProtectedRoute>
  }
/>
      </Routes>

    </BrowserRouter>

  )
}

export default App