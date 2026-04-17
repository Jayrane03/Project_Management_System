import { useEffect, useState } from "react"
import API from "../services/api"
import { useParams } from "react-router-dom"
import {
  TextField,
  Button,
  MenuItem,
  Typography,
  Box,
  Grid,
  Paper,
  Stack
} from "@mui/material"
import AddIcon from "@mui/icons-material/Add"
import TaskCard from "../components/TaskCard"

import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers"
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs"

export default function Project() {
  const { id } = useParams()

  const [tasks, setTasks] = useState([])
  const [status, setStatus] = useState("")
  const [sort, setSort] = useState("due_date_asc")

  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "todo",
    priority: "medium",
    due_date: null
  })

  const load = () => {
    let sortQuery = ""

    if (sort === "due_date_asc") sortQuery = "due_date"
    if (sort === "due_date_desc") sortQuery = "-due_date"

    API.get(`/projects/${id}/tasks?status=${status}&sort=${sortQuery}`)
      .then(res => setTasks(res.data.results || res.data))
  }

  useEffect(() => {
    load()
  }, [status, sort])

  const addTask = () => {
    if (!form.title.trim()) return

    API.post(`/projects/${id}/tasks`, {
      ...form,
      due_date: form.due_date ? form.due_date.toISOString() : null
    }).then(() => {
      setForm({
        title: "",
        description: "",
        status: "todo",
        priority: "medium",
        due_date: null
      })
      load()
    })
  }

  return (
    <Box sx={{ px: { xs: 2, md: 4 }, py: 3 }}>

      <Typography variant="h4" fontWeight="bold" mb={3}>
        Project Tasks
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
          Add New Task
        </Typography>

        <Grid container spacing={2}>

          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              label="Title"
              value={form.title}
              onChange={e => setForm({ ...form, title: e.target.value })}
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              label="Description"
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })}
            />
          </Grid>

          <Grid item xs={12} md={2}>
            <TextField
              select
              fullWidth
              label="Status"
              value={form.status}
              onChange={e => setForm({ ...form, status: e.target.value })}
            >
              <MenuItem value="todo">Todo</MenuItem>
              <MenuItem value="in-progress">In Progress</MenuItem>
              <MenuItem value="done">Done</MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={12} md={2}>
            <TextField
              select
              fullWidth
              label="Priority"
              value={form.priority}
              onChange={e => setForm({ ...form, priority: e.target.value })}
            >
              <MenuItem value="low">Low</MenuItem>
              <MenuItem value="medium">Medium</MenuItem>
              <MenuItem value="high">High</MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={12} md={4}>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker
                label="Due Date"
                value={form.due_date}
                onChange={(value) =>
                  setForm({ ...form, due_date: value })
                }
                renderInput={(params) => (
                  <TextField fullWidth {...params} />
                )}
              />
            </LocalizationProvider>
          </Grid>

          <Grid item xs={12} md={2}>
            <Button
              fullWidth
              variant="contained"
              startIcon={<AddIcon />}
              onClick={addTask}
              sx={{ height: "56px", fontWeight: "bold" }}
            >
              Add Task
            </Button>
          </Grid>

        </Grid>
      </Paper>

      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        mb={3}
        justifyContent="space-between"
        alignItems="center"
      >
        <Typography variant="h6">All Tasks</Typography>

        <Stack direction="row" spacing={2}>

          <TextField
            select
            label="Filter Status"
            value={status}
            onChange={e => setStatus(e.target.value)}
            sx={{ width: 180 }}
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="todo">Todo</MenuItem>
            <MenuItem value="in-progress">In Progress</MenuItem>
            <MenuItem value="done">Done</MenuItem>
          </TextField>

          <TextField
            select
            label="Sort By"
            value={sort}
            onChange={e => setSort(e.target.value)}
            sx={{ width: 220 }}
          >
            <MenuItem value="due_date_asc">
              Due Date (Earliest)
            </MenuItem>
            <MenuItem value="due_date_desc">
              Due Date (Latest)
            </MenuItem>
          </TextField>

        </Stack>
      </Stack>

      <Grid container spacing={3}>
        {tasks.length > 0 ? (
          tasks.map(t => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={t._id}>
              <TaskCard task={t} refresh={load} />
            </Grid>
          ))
        ) : (
          <Box width="100%" textAlign="center" mt={5}>
            <Typography color="gray">No tasks found</Typography>
          </Box>
        )}
      </Grid>

    </Box>
  )
}