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
      localStorage.setItem("user", JSON.stringify(res.data.user))
      navigate("/dashboard")
    } catch (err) {
      setError(err.response?.data?.message || "Login failed")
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
            Welcome Back 👋
          </Typography>

          <Typography variant="body2" color="gray" mb={3}>
            Login to continue managing your projects
          </Typography>

          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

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
            Login
          </Button>

          <Typography variant="body2" mt={3} textAlign="center">
            Don’t have an account?{" "}
            <Link
              component="button"
              onClick={() => navigate("/register")}
              underline="hover"
            >
              Register
            </Link>
          </Typography>
        </Paper>
      </Container>
    </Box>
  )
}