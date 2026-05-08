import {
  useState,
  useEffect
} from "react"

import {
  RecaptchaVerifier,
  signInWithPhoneNumber
} from "firebase/auth"

import {
  auth
} from "../firebase/firebase"
import {
  useNavigate
} from "react-router-dom"

function Login() {

  const navigate = useNavigate()
useEffect(() => {

  const currentUser =

    JSON.parse(
      localStorage.getItem(
        "currentUser"
      )
    )

  if (currentUser) {

    navigate("/dashboard")

  }

}, [])
  // LOGIN STATES

  const [mobile, setMobile] =
    useState("")

  const [password, setPassword] =
    useState("")

  // SIGNUP STATES

  const [shopName, setShopName] =
    useState("")

  const [email, setEmail] =
    useState("")

  const [address, setAddress] =
    useState("")

  const [signupMobile,
    setSignupMobile] =
    useState("")

  const [signupPassword,
    setSignupPassword] =
    useState("")

  const [confirmPassword,
    setConfirmPassword] =
    useState("")

  const [otp, setOtp] =
    useState("")

  

  const [isSignup,
    setIsSignup] =
    useState(false)

    const [confirmationResult,
  setConfirmationResult] =
  useState(null)
  // MOBILE INPUT HANDLER

  const handleMobileChange = (
    value,
    setter
  ) => {

    const cleanedValue =
      value.replace(/\D/g, "")

    if (
      cleanedValue.length <= 10
    ) {

      setter(cleanedValue)

    }

  }

  // SEND OTP

 const sendOtp = async () => {

  if (
    signupMobile.length !== 10
  ) {

    alert(
      "Enter valid mobile number"
    )

    return
  }

  try {

    // CREATE RECAPTCHA

    window.recaptchaVerifier =

      new RecaptchaVerifier(

        auth,

        "recaptcha-container",

        {
          size: "invisible"
        }
      )

    const appVerifier =
      window.recaptchaVerifier

    // INDIA FORMAT

    const phoneNumber =
      "+91" + signupMobile

    // SEND OTP

    const result =

      await signInWithPhoneNumber(

        auth,

        phoneNumber,

        appVerifier
      )

    setConfirmationResult(result)

    alert(
      "OTP Sent Successfully"
    )

  }

  catch (error) {

    console.log(error)

alert(error.message)

    alert(
      "Failed to send OTP"
    )
  }
}

    

    
  

  // SIGNUP

 const handleSignup = async () => {

    // EMPTY CHECK

    if (

      !shopName ||
      !email ||
      !address ||
      !signupMobile ||
      !signupPassword ||
      !confirmPassword ||
      !otp

    ) {

      alert(
        "Fill all fields"
      )

      return
    }

    // SHOP NAME VALIDATION

    if (
      shopName.trim().length < 3
    ) {

      alert(
        "Shop name must be minimum 3 letters"
      )

      return
    }

    // EMAIL VALIDATION

    const emailRegex =

      /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (
      !emailRegex.test(email)
    ) {

      alert(
        "Enter valid email"
      )

      return
    }

    // ADDRESS VALIDATION

    if (
      address.trim().length < 5
    ) {

      alert(
        "Enter proper address"
      )

      return
    }

    // MOBILE VALIDATION

    if (
      signupMobile.length !== 10
    ) {

      alert(
        "Mobile number must be exactly 10 digits"
      )

      return
    }

    // PASSWORD VALIDATION

    if (
      signupPassword.length < 6
    ) {

      alert(
        "Password must be minimum 6 characters"
      )

      return
    }

    // PASSWORD MATCH

    if (
      signupPassword !==
      confirmPassword
    ) {

      alert(
        "Passwords do not match"
      )

      return
    }

    // OTP CHECK

    if (!confirmationResult) {

  alert(
    "Please send OTP first"
  )

  return
}

try {

  await confirmationResult.confirm(
    otp
  )

}

catch {

  alert("Invalid OTP")

  return
}
    // GET EXISTING USERS

    const existingUsers =

      JSON.parse(
        localStorage.getItem("users")
      ) || []

    // DUPLICATE MOBILE CHECK

    const userExists =
      existingUsers.find(

        (user) =>

          user.mobile === signupMobile
      )

    if (userExists) {

      alert(
        "Mobile number already registered"
      )

      return
    }

    // CREATE USER

    const newUser = {

      id: Date.now(),

      shopName:
        shopName.trim(),

      email:
        email.trim(),

      address:
        address.trim(),

      mobile: signupMobile,

      password: signupPassword,

      products: [],

      billHistory: []

    }

    // SAVE USERS

    const updatedUsers = [

      ...existingUsers,

      newUser

    ]

    localStorage.setItem(

      "users",

      JSON.stringify(updatedUsers)
    )

    alert(
      "Account created successfully"
    )

    // CLEAR FIELDS

    setShopName("")
    setEmail("")
    setAddress("")
    setSignupMobile("")
    setSignupPassword("")
    setConfirmPassword("")
    setOtp("")
  

    setIsSignup(false)
  }

  // LOGIN

  const handleLogin = () => {

    if (
      mobile.length !== 10
    ) {

      alert(
        "Enter valid mobile number"
      )

      return
    }

    if (!password) {

      alert(
        "Enter password"
      )

      return
    }

    const users =

      JSON.parse(
        localStorage.getItem("users")
      ) || []

    const matchedUser =
      users.find(

        (user) =>

          user.mobile === mobile &&

          user.password === password
      )

    if (!matchedUser) {

      alert(
        "Wrong mobile or password"
      )

      return
    }

    // SAVE CURRENT USER

    localStorage.setItem(

      "currentUser",

      JSON.stringify(matchedUser)
    )

    // CLEAR LOGIN FIELDS

    setMobile("")
    setPassword("")

    navigate("/dashboard")
  }

  return (

    <div className="page">

      <h1>

        {
          isSignup

            ? "Create Shop Account"

            : "Shop Login"
        }

      </h1>

      {
        isSignup

          ? (

              <>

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
                  type="tel"
                  maxLength={10}
                  placeholder="Mobile Number"

                  value={signupMobile}

                  onChange={(e) =>

                    handleMobileChange(
                      e.target.value,
                      setSignupMobile
                    )
                  }
                />

                <button
                  onClick={sendOtp}
                >
                  Send OTP
                </button>

                <input
                  type="text"
                  placeholder="Enter OTP"

                  value={otp}

                  onChange={(e) =>
                    setOtp(
                      e.target.value
                    )
                  }
                />

                <input
                  type="password"
                  placeholder="Password"

                  value={signupPassword}

                  onChange={(e) =>
                    setSignupPassword(
                      e.target.value
                    )
                  }
                />

                <input
                  type="password"
                  placeholder="Re-enter Password"

                  value={confirmPassword}

                  onChange={(e) =>
                    setConfirmPassword(
                      e.target.value
                    )
                  }
                />

                <button
                  onClick={handleSignup}
                >
                  Create Account
                </button>

              </>

            )

          : (

              <>

                <input
                  type="tel"
                  maxLength={10}
                  placeholder="Mobile Number"

                  value={mobile}

                  onChange={(e) =>

                    handleMobileChange(
                      e.target.value,
                      setMobile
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
                  onClick={handleLogin}
                >
                  Login
                </button>

              </>

            )
      }

    <button

  onClick={() =>

    setIsSignup(!isSignup)
  }
>

  {
    isSignup

      ? "Already have account?"

      : "Create New Account"
  }

</button>

<div id="recaptcha-container"></div>
    </div>

  )

}
export default Login