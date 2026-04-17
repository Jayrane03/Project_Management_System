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
    if (user?.name) return user.name.charAt(0).toUpperCase()
    if (user?.email) return user.email.charAt(0).toUpperCase()
    return "U"
  }

  return (
    <AppBar
      position="static"
      sx={{
        background: "linear-gradient(90deg, #1e293b, #0f172a)",
        boxShadow: "0 5px 15px rgba(0,0,0,0.4)"
      }}
    >
      <Toolbar>

        <Typography
          sx={{ flexGrow: 1, cursor: "pointer", fontWeight: "bold" }}
          onClick={() => nav("/")}
        >
          PMS Dashboard
        </Typography>

        {token && (
          <Box sx={{ display: "flex", gap: 2 }}>
            <Button
              color={location.pathname === "/" ? "secondary" : "inherit"}
              onClick={() => nav("/")}
            >
              Projects
            </Button>

            <Button
              color={location.pathname.includes("/project") ? "secondary" : "inherit"}
              onClick={() => nav("/")}
            >
              Tasks
            </Button>
          </Box>
        )}

        <Box sx={{ display: "flex", alignItems: "center", gap: 2, ml: 2 }}>
          {token ? (
            <>
              <Avatar
                sx={{
                  bgcolor: "#6366f1",
                  fontWeight: "bold",
                  cursor: "pointer"
                }}
              >
                {getInitial()}
              </Avatar>

              <Button
                color="error"
                onClick={() => {
                  localStorage.removeItem("token")
                  localStorage.removeItem("user")
                  nav("/login")
                }}
              >
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button onClick={() => nav("/login")}>Login</Button>
              <Button onClick={() => nav("/register")}>Register</Button>
            </>
          )}
        </Box>

      </Toolbar>
    </AppBar>
  )
}