import { useState } from "react"
import {
  TextField,
  Button,
  Container,
  Typography,
  Box,
  Alert,
  Paper,
  Link
} from "@mui/material"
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

      navigate("/")
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed")
    }
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #0f172a, #1e293b)"
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={10}
          sx={{
            p: 4,
            borderRadius: 4,
            background: "#1e293b",
            boxShadow: "0 15px 40px rgba(0,0,0,0.6)"
          }}
        >
          <Typography variant="h4" fontWeight="bold" mb={1}>
            Create Account 🚀
          </Typography>

          <Typography variant="body2" color="gray" mb={3}>
            Register to start managing your projects
          </Typography>

          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          <TextField
            fullWidth
            margin="normal"
            label="Full Name"
            name="name"
            value={form.name}
            onChange={handleChange}
          />

          <TextField
            fullWidth
            margin="normal"
            label="Email Address"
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

          <Button
            fullWidth
            variant="contained"
            sx={{
              mt: 3,
              height: "50px",
              fontWeight: "bold",
              borderRadius: 2
            }}
            onClick={handleSubmit}
          >
            Register
          </Button>

          <Typography variant="body2" mt={3} textAlign="center">
            Already have an account?{" "}
            <Link
              component="button"
              onClick={() => navigate("/login")}
              underline="hover"
            >
              Login
            </Link>
          </Typography>
        </Paper>
      </Container>
    </Box>
  )
}