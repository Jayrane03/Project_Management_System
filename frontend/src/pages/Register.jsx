import { useState } from "react"
import { TextField, Button, Container, Typography, Box, Alert } from "@mui/material"
import { useNavigate } from "react-router-dom"
import API from "../services/api"

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  })
  const [error, setError] = useState("")
  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async () => {
    try {
      setError("")

      if (!form.name || !form.email || !form.password) {
        return setError("All fields are required")
      }

      await API.post("/register", form)

      navigate("/login")
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed")
    }
  }

  return (
    <Container maxWidth="sm">
      <Box mt={10} p={4} bgcolor="background.paper" borderRadius={2}>
        <Typography variant="h5" mb={2}>Register</Typography>

        {error && <Alert severity="error">{error}</Alert>}

        <TextField
          fullWidth
          margin="normal"
          label="Name"
          name="name"
          value={form.name}
          onChange={handleChange}
        />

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
          Register
        </Button>
      </Box>
    </Container>
  )
}