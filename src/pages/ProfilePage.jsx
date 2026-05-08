import {
  useContext,
  useState
} from "react"

import {
  useNavigate
} from "react-router-dom"

import Navbar
from "../components/Navbar"

import {
  StoreContext
} from "../context/StoreContext"

function ProfilePage() {

  const navigate =
    useNavigate()

  const {

  currentUser,
  setCurrentUser

} = useContext(StoreContext)
  const [shopName,
    setShopName] =

    useState(
      currentUser?.shopName || ""
    )

  const [email,
    setEmail] =

    useState(
      currentUser?.email || ""
    )

  const [address,
    setAddress] =

    useState(
      currentUser?.address || ""
    )

  const [password,
    setPassword] =

    useState(
      currentUser?.password || ""
    )

  // SAVE PROFILE

  const saveProfile = () => {

    if (
      shopName.trim().length < 3
    ) {

      alert(
        "Shop name too short"
      )

      return
    }

    if (
      address.trim().length < 5
    ) {

      alert(
        "Enter proper address"
      )

      return
    }

    if (
      password.length < 6
    ) {

      alert(
        "Password minimum 6 characters"
      )

      return
    }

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

            shopName,
            email,
            address,
            password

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

      shopName,
      email,
      address,
      password

    }

    localStorage.setItem(

      "currentUser",

      JSON.stringify(
        updatedCurrentUser
      )
    )
    setCurrentUser(
  updatedCurrentUser
)

    alert(
      "Profile Updated"
    )
  }

  // LOGOUT

  const logout = () => {

    localStorage.removeItem(
      "currentUser"
    )

    navigate("/")
  }

  return (

    <div className="page">

      <Navbar />

      <div className="profile-card">

        <h2>
          {shopName}
        </h2>

        <p>
          📞 {currentUser?.mobile}
        </p>

        <p>
          📧 {email}
        </p>

      </div>

      <div className="profile-form">

        <input
          type="text"
          placeholder="Shop Name"

          value={shopName}

          onChange={(e) =>
            setShopName(
              e.target.value
            )
          }
        />

        <input
          type="email"
          placeholder="Email"

          value={email}

          onChange={(e) =>
            setEmail(
              e.target.value
            )
          }
        />

        <input
          type="text"
          placeholder="Address"

          value={address}

          onChange={(e) =>
            setAddress(
              e.target.value
            )
          }
        />

        <input
          type="password"
          placeholder="Password"

          value={password}

          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
        />

        <button
          onClick={saveProfile}
        >
          Save Changes
        </button>

        <button
          className="logout-btn"
          onClick={logout}
        >
          Logout
        </button>

      </div>

    </div>

  )
}

export default ProfilePage