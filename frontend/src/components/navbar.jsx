import {
  AppBar,
  Toolbar,
  Button,
  Typography,
  Box,
  Avatar
} from "@mui/material"
import { useNavigate, useLocation } from "react-router-dom"

export default function Navbar() {
  const nav = useNavigate()
  const location = useLocation()

  const token = localStorage.getItem("token")
  const user = JSON.parse(localStorage.getItem("user") || "{}")

const getInitial = () => {
  const name = user?.name?.trim()
  const email = user?.email?.trim()

  if (name && name.length > 0) {
    return name[0].toUpperCase()
  }

  if (email && email.length > 0) {
    return email[0].toUpperCase()
  }

  return "U"
}

  const handleLogout = () => {
    localStorage.clear()
    nav("/")
  }

  return (
    <AppBar
      position="static"
      sx={{
        background: "linear-gradient(90deg, #1e293b, #0f172a)"
      }}
    >
      <Toolbar>

        <Typography
          sx={{ flexGrow: 1, cursor: "pointer", fontWeight: "bold" }}
          onClick={() => nav(token ? "/dashboard" : "/")}
        >
          PMS Dashboard
        </Typography>

        {/* ✅ SHOW ONLY IF LOGGED IN */}
        {token && (
          <Box sx={{ display: "flex", gap: 2 }}>
            <Button
              color={location.pathname === "/dashboard" ? "secondary" : "inherit"}
              onClick={() => nav("/dashboard")}
            >
              Projects
            </Button>
          </Box>
        )}

        {/* RIGHT SIDE */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          {token ? (
            <>
              <Avatar sx={{ bgcolor: "#6366f1" }}>
                {getInitial()}
              </Avatar>

              <Button color="error" onClick={handleLogout}>
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button onClick={() => nav("/")}>Login</Button>
              <Button onClick={() => nav("/register")}>Register</Button>
            </>
          )}
        </Box>

      </Toolbar>
    </AppBar>
  )
}