import React from "react"

import ReactDOM
from "react-dom/client"

import App
from "./App"

import "./index.css"

import StoreProvider
from "./context/StoreContext"

import {

  ToastContainer

} from "react-toastify"

import "react-toastify/dist/ReactToastify.css"

ReactDOM.createRoot(

  document.getElementById("root")

).render(

  <React.StrictMode>

    <ToastContainer />

    <StoreProvider>

      <App />

    </StoreProvider>

  </React.StrictMode>
)