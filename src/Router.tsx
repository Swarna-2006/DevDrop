import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { useEffect, useState } from "react"
import Login from "./pages/Login"
import App from "./App"

export default function Router() {
  const [isAuth, setIsAuth] = useState<boolean | null>(null)

  useEffect(() => {
    const checkAuth = () => {
      const auth = localStorage.getItem("auth") === "true"
      setIsAuth(auth)
    }

    checkAuth()

    window.addEventListener("storage", checkAuth)
    window.addEventListener("auth-change", checkAuth as EventListener)

    return () => {
      window.removeEventListener("storage", checkAuth)
      window.removeEventListener("auth-change", checkAuth as EventListener)
    }
  }, [])

  if (isAuth === null) return null

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={!isAuth ? <Login /> : <Navigate to="/builder" />}
        />

        <Route
          path="/builder"
          element={isAuth ? <App /> : <Navigate to="/" />}
        />
      </Routes>
    </BrowserRouter>
  )
}