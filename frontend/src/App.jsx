import React from "react"
import Home from "./pages/Home"
import { useEffect } from "react"
import getCurrentUser from "./features/getCurrentUser.js"

export default function App() { 
  useEffect(() => {
    const getUser = async () => {
      await getCurrentUser()
    }

    getUser()
  }, [])
  return (
    <>
     <Home/>
    </>
  )
}
