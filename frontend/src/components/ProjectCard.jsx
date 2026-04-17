import {
  Card,
  CardContent,
  Typography,
  Button,
  Chip,
  Box,
  LinearProgress,
  Stack
} from "@mui/material"
import CheckCircleIcon from "@mui/icons-material/CheckCircle"
import PendingIcon from "@mui/icons-material/Pending"
import CalendarTodayIcon from "@mui/icons-material/CalendarToday"
import ArrowForwardIcon from "@mui/icons-material/ArrowForward"
import { useNavigate } from "react-router-dom"

export default function ProjectCard({ project }) {
  const navigate = useNavigate()

  const progress =
    project.totalTasks > 0
      ? (project.doneTasks / project.totalTasks) * 100
      : 0

  return (
    <Card
      sx={{
        borderRadius: 4,
        minHeight: 240,
        background: "linear-gradient(135deg, #1e293b, #0f172a)",
        boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
        transition: "0.3s",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: "0 15px 35px rgba(0,0,0,0.7)"
        }
      }}
    >
      <CardContent>

        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h6" fontWeight="bold">
            {project.name}
          </Typography>

          <Chip
          className="chips"
            icon={project.isCompleted ? <CheckCircleIcon /> : <PendingIcon />}
            label={project.isCompleted ? "Completed" : "In Progress"}
            color={project.isCompleted ? "success" : "warning"}
            size="small"
          />
        </Stack>

        <Stack direction="row" alignItems="center" spacing={1} mt={1}>
          <CalendarTodayIcon sx={{ fontSize: 16, color: "gray" }} />
          <Typography variant="caption" color="gray">
            {project.createdAt
              ? new Date(project.createdAt).toLocaleDateString("en-GB")
              : "Unknown date"}
          </Typography>
        </Stack>

        <Box mt={2}>
          <Typography variant="body2" color="gray">
            {project.doneTasks}/{project.totalTasks} tasks completed
          </Typography>
        </Box>

        <LinearProgress
          variant="determinate"
          value={progress}
          sx={{
            height: 6,
            borderRadius: 5,
            mt: 1,
            mb: 2
          }}
        />

        <Button
          fullWidth
          variant="contained"
          endIcon={<ArrowForwardIcon />}
          onClick={() => navigate(`/project/${project._id}`)}
          sx={{
            fontWeight: "bold",
            borderRadius: 2
          }}
        >
          Open Project
        </Button>

      </CardContent>
    </Card>
  )
}