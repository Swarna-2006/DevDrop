import { useState } from "react"
import { useNavigate } from "react-router-dom"

export default function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  // DEFAULT LOGIN
  const DEFAULT_EMAIL = "Admin"
  const DEFAULT_PASSWORD = "1234"

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()

    if (email === DEFAULT_EMAIL && password === DEFAULT_PASSWORD) {
      localStorage.setItem("auth", "true")

      window.dispatchEvent(new Event("auth-change"))

      navigate("/builder")
    } else {
      setError("Invalid credentials")
    }
  }

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#0f172a",
      }}
    >
      <form
        onSubmit={handleLogin}
        style={{
          background: "#111827",
          padding: "40px",
          borderRadius: "10px",
          color: "white",
          width: "320px",
        }}
      >
        <h2>CodeFree Forge</h2>

        <input
          type="text"
          placeholder="Username or Email"
          autoComplete="username"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "10px",
          }}
        />

        <input
          type="password"
          placeholder="Password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "10px",
          }}
        />

        {error && (
          <div
            style={{
              color: "#f87171",
              fontSize: "13px",
              marginTop: "8px",
            }}
          >
            {error}
          </div>
        )}

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "15px",
            background: "#2563eb",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Login
        </button>

        <div
          style={{
            fontSize: "12px",
            color: "#9ca3af",
            marginTop: "12px",
          }}
        >
        </div>
      </form>
    </div>
  )
}