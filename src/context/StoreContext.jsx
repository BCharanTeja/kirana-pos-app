import {
  createContext,
  useState,
  useEffect
} from "react"

export const StoreContext =
  createContext()

function StoreProvider({ children }) {

  // CURRENT USER

 const [currentUser,
  setCurrentUser] = useState(

    JSON.parse(
      localStorage.getItem(
        "currentUser"
      )
    )
  )

  // PRODUCTS

  const [products, setProducts] =
    useState(
      currentUser?.products || []
    )

  // CURRENT BILL

  const [billItems, setBillItems] =
    useState([])

  // BILL HISTORY

  const [billHistory, setBillHistory] =
    useState(
      currentUser?.billHistory || []
    )

  // UPDATE USER DATA

  useEffect(() => {

    if (!currentUser) return

    const users =

      JSON.parse(
        localStorage.getItem(
          "users"
        )
      ) || []

    const updatedUsers =
      users.map((user) => {

        if (
          user.mobile ===
          currentUser.mobile
        ) {

          return {

            ...user,

            products,

            billHistory

          }
        }

        return user
      })

    // SAVE USERS

    localStorage.setItem(

      "users",

      JSON.stringify(updatedUsers)
    )

    // UPDATE CURRENT USER

    const updatedCurrentUser = {

      ...currentUser,

      products,

      billHistory

    }

    localStorage.setItem(

      "currentUser",

      JSON.stringify(
        updatedCurrentUser
      )
    )

  }, [products, billHistory])

  return (

    <StoreContext.Provider
      value={{

        currentUser,
setCurrentUser,
        products,
        setProducts,

        billItems,
        setBillItems,

        billHistory,
        setBillHistory

      }}
    >

      {children}

    </StoreContext.Provider>

  )
}

export default StoreProvider