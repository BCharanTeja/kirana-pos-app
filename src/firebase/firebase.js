import {
  initializeApp
} from "firebase/app"

import {
  getAuth
} from "firebase/auth"

import {
  getFirestore
} from "firebase/firestore"

import {

  collection,
  addDoc,
  getDocs,

  query,
  where,

  onSnapshot,

  deleteDoc,
  updateDoc,
  doc

} from "firebase/firestore"

// FIREBASE CONFIG

const firebaseConfig = {

  apiKey:
    "AIzaSyCBBVHWxJYMgZdNI1VPPJ_Usb9U6qaJXP4",

  authDomain:
    "kirana-billing-app-86ed0.firebaseapp.com",

  projectId:
    "kirana-billing-app-86ed0",

  storageBucket:
    "kirana-billing-app-86ed0.firebasestorage.app",

  messagingSenderId:
    "187844178813",

  appId:
    "1:187844178813:web:8206c861d1bc94e50ed214",

  measurementId:
    "G-1S7BE88DEE"
}

// INITIALIZE FIREBASE

const app =
  initializeApp(firebaseConfig)

// AUTH

export const auth =
  getAuth(app)

// FIRESTORE

export const db =
  getFirestore(app)

//
// PRODUCTS
//

// ADD PRODUCT

export const addProductToDB =
  async (
    product,
    mobile
  ) => {

    try {

      await addDoc(

        collection(
          db,
          "products"
        ),

        {

          ...product,

          mobile
        }
      )

    }

    catch (error) {

      console.log(error)
    }
  }

// GET PRODUCTS

export const getProductsFromDB =
  async (mobile) => {

    try {

      const q = query(

        collection(
          db,
          "products"
        ),

        where(
          "mobile",
          "==",
          mobile
        )
      )

      const querySnapshot =
        await getDocs(q)

      const products = []

      querySnapshot.forEach((doc) => {

        products.push({

          id: doc.id,

          ...doc.data()
        })
      })

      return products
    }

    catch (error) {

      console.log(error)

      return []
    }
  }

// REALTIME PRODUCTS

export const subscribeProducts =
  (mobile, callback) => {

    const q = query(

      collection(
        db,
        "products"
      ),

      where(
        "mobile",
        "==",
        mobile
      )
    )

    return onSnapshot(

      q,

      (snapshot) => {

        const products = []

        snapshot.forEach((doc) => {

          products.push({

            id: doc.id,

            ...doc.data()
          })
        })

        callback(products)
      }
    )
  }

// DELETE PRODUCT

export const deleteProductFromDB =
  async (id) => {

    try {

      await deleteDoc(

        doc(
          db,
          "products",
          id
        )
      )

    }

    catch (error) {

      console.log(error)
    }
  }

// UPDATE PRODUCT PRICE

export const updateProductPriceInDB =
  async (
    id,
    newPrice
  ) => {

    try {

      await updateDoc(

        doc(
          db,
          "products",
          id
        ),

        {
          price:
            Number(newPrice)
        }
      )

    }

    catch (error) {

      console.log(error)
    }
  }
export const updateProductStockInDB =
  async (

    productId,

    newStock

  ) => {

    try {

      await updateDoc(

        doc(
          db,
          "products",
          productId
        ),

        {
          stock:
            Number(newStock)
        }
      )

    }

    catch (error) {

      console.log(error)
    }
  }
// REDUCE STOCK

export const reduceStockInDB =
  async (
    productId,
    quantity,
    currentStock
  ) => {

    try {

      await updateDoc(

        doc(
          db,
          "products",
          productId
        ),

        {
          stock:
            currentStock - quantity
        }
      )

    }

    catch (error) {

      console.log(error)
    }
  }

//
// BILLS
//

// ADD BILL

export const addBillToDB =
  async (
    bill,
    mobile
  ) => {

    try {

      await addDoc(

        collection(
          db,
          "bills"
        ),

        {

          ...bill,

          mobile
        }
      )

    }

    catch (error) {

      console.log(error)
    }
  }

// GET BILLS

export const getBillsFromDB =
  async (mobile) => {

    try {

      const q = query(

        collection(
          db,
          "bills"
        ),

        where(
          "mobile",
          "==",
          mobile
        )
      )

      const querySnapshot =
        await getDocs(q)

      const bills = []

      querySnapshot.forEach((doc) => {

        bills.push({

          id: doc.id,

          ...doc.data()
        })
      })

      return bills
    }

    catch (error) {

      console.log(error)

      return []
    }
  }

// REALTIME BILLS

export const subscribeBills =
  (mobile, callback) => {

    const q = query(

      collection(
        db,
        "bills"
      ),

      where(
        "mobile",
        "==",
        mobile
      )
    )

    return onSnapshot(

      q,

      (snapshot) => {

        const bills = []

        snapshot.forEach((doc) => {

          bills.push({

            id: doc.id,

            ...doc.data()
          })
        })

        callback(
          bills.reverse()
        )
      }
    )
  }