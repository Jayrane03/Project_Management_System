import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions,
  MenuItem
} from "@mui/material"
import DeleteIcon from "@mui/icons-material/Delete"
import EditIcon from "@mui/icons-material/Edit"
import { useState } from "react"
import API from "../services/api"

import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers"
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs"
import dayjs from "dayjs"

export default function TaskCard({ task, refresh }) {
  const [open, setOpen] = useState(false)

  const [form, setForm] = useState({
    title: task.title,
    description: task.description || "",
    status: task.status,
    priority: task.priority || "",
    due_date: task.due_date || null
  })

  const deleteTask = () => {
    API.delete(`/tasks/${task._id}`).then(refresh)
  }

  const updateTask = () => {
    API.put(`/tasks/${task._id}`, {
      ...form,
      due_date: form.due_date
    }).then(() => {
      setOpen(false)
      refresh()
    })
  }

  const getStatusColor = () => {
    if (task.status === "done") return "success"
    if (task.status === "in-progress") return "warning"
    return "default"
  }

  return (
    <>
      <Card
        sx={{
          mt: 2,
          borderRadius: 3,
          background: "#1e293b",
          boxShadow: "0 6px 15px rgba(0,0,0,0.4)",
          transition: "0.3s",
          "&:hover": { transform: "scale(1.02)" }
        }}
      >
        <CardContent>

          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography variant="h6">{task.title}</Typography>
            <Chip label={task.status} color={getStatusColor()} size="small" />
          </Box>

          <Typography variant="body2" color="gray" mt={1}>
            {task.description || "No description"}
          </Typography>

          <Typography variant="caption" color="gray" mt={1} display="block">
            📅 {task.due_date
              ? new Date(task.due_date).toLocaleDateString("en-GB")
              : "No due date"}
          </Typography>

          <Box mt={2} display="flex" justifyContent="space-between" alignItems="center">
            <Typography variant="caption">
              Priority: {task.priority || "N/A"}
            </Typography>

            <Box display="flex" gap={1}>
              <Button
                size="small"
                variant="outlined"
                startIcon={<EditIcon />}
                onClick={() => setOpen(true)}
              >
                Edit
              </Button>

              <Button
                variant="outlined"
                color="error"
                size="small"
                startIcon={<DeleteIcon />}
                onClick={deleteTask}
              >
                Delete
              </Button>
            </Box>
          </Box>

        </CardContent>
      </Card>

      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Edit Task</DialogTitle>

        <DialogContent>

          <TextField
            fullWidth
            margin="normal"
            label="Title"
            value={form.title}
            onChange={e => setForm({ ...form, title: e.target.value })}
          />

          <TextField
            fullWidth
            margin="normal"
            label="Description"
            value={form.description}
            onChange={e => setForm({ ...form, description: e.target.value })}
          />

          <TextField
            select
            fullWidth
            margin="normal"
            label="Status"
            value={form.status}
            onChange={e => setForm({ ...form, status: e.target.value })}
          >
            <MenuItem value="todo">Todo</MenuItem>
            <MenuItem value="in-progress">In Progress</MenuItem>
            <MenuItem value="done">Done</MenuItem>
          </TextField>

          <TextField
            select
            fullWidth
            margin="normal"
            label="Priority"
            value={form.priority}
            onChange={e => setForm({ ...form, priority: e.target.value })}
          >
            <MenuItem value="low">Low</MenuItem>
            <MenuItem value="medium">Medium</MenuItem>
            <MenuItem value="high">High</MenuItem>
          </TextField>

          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              label="Due Date"
              value={form.due_date ? dayjs(form.due_date) : null}
              onChange={(value) =>
                setForm({
                  ...form,
                  due_date: value ? value.toISOString() : null
                })
              }
              renderInput={(params) => (
                <TextField fullWidth margin="normal" {...params} />
              )}
            />
          </LocalizationProvider>

        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={updateTask}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}