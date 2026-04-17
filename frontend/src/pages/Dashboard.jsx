import { useEffect, useState } from "react"
import API from "../services/api"
import {
  Grid,
  TextField,
  Button,
  Box,
  Typography,
  Paper,
  Alert,
  Pagination
} from "@mui/material"
import AddIcon from "@mui/icons-material/Add"
import ProjectCard from "../components/ProjectCard"

export default function Dashboard() {
  const [projects, setProjects] = useState([])
  const [name, setName] = useState("")
  const [error, setError] = useState("")

  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  const load = () => {
    API.get(`/projects?page=${page}&limit=6`)
      .then(res => {
        setProjects(res.data.results || [])
        setTotalPages(res.data.totalPages || 1)
      })
      .catch(() => setProjects([]))
  }

  useEffect(() => {
    load()
  }, [page])

  const create = async () => {
    try {
      setError("")

      if (!name.trim()) {
        return setError("Project name is required")
      }

      await API.post("/projects", { name: name.trim() })

      setName("")
      load()
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create project")
    }
  }

  return (
    <Box sx={{ px: { xs: 2, md: 4 }, py: 3 }}>

      <Typography variant="h4" fontWeight="bold" mb={3}>
        Projects Dashboard
      </Typography>

      <Paper
        sx={{
          p: 3,
          mb: 4,
          borderRadius: 4,
          background: "linear-gradient(135deg, #1e293b, #0f172a)",
          boxShadow: "0 10px 25px rgba(0,0,0,0.5)"
        }}
      >
        <Typography variant="h6" mb={2}>
          Create New Project
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Grid container spacing={2} alignItems="center">

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Project Name"
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </Grid>

          <Grid item xs={12} md={3}>
            <Button
              fullWidth
              variant="contained"
              size="large"
              startIcon={<AddIcon />}
              onClick={create}
              sx={{ height: "56px", fontWeight: "bold" }}
            >
              Add Project
            </Button>
          </Grid>

        </Grid>
      </Paper>

      <Grid container spacing={3}>
        {projects.length > 0 ? (
          projects.map(p => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={p._id}>
              <ProjectCard project={p} />
            </Grid>
          ))
        ) : (
          <Typography>No projects found</Typography>
        )}
      </Grid>

      <Box display="flex" justifyContent="center" mt={4}>
        <Pagination
          count={totalPages}
          page={page}
          onChange={(e, value) => setPage(value)}
          color="primary"
        />
      </Box>

    </Box>
  )
}