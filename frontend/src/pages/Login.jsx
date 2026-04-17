import { useState } from "react"
import { TextField, Button, Container, Typography, Box, Alert } from "@mui/material"
import { useNavigate } from "react-router-dom"
import API from "../services/api"

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" })
  const [error, setError] = useState("")
  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async () => {
    try {
      setError("")
      if (!form.email || !form.password) {
        return setError("All fields are required")
      }

      const res = await API.post("/login", form)

      localStorage.setItem("token", res.data.token)
      navigate("/")
    } catch (err) {
      setError(err.response?.data?.message || "Login failed")
    }
  }

  return (
    <Container maxWidth="sm">
      <Box mt={10} p={4} bgcolor="background.paper" borderRadius={2}>
        <Typography variant="h5" mb={2}>Login</Typography>

        {error && <Alert severity="error">{error}</Alert>}

        <TextField
          fullWidth
          margin="normal"
          label="Email"
          name="email"
          value={form.email}
          onChange={handleChange}
        />

        <TextField
          fullWidth
          margin="normal"
          label="Password"
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
        />

        <Button fullWidth variant="contained" sx={{ mt: 2 }} onClick={handleSubmit}>
          Login
        </Button>
      </Box>
    </Container>
  )
}