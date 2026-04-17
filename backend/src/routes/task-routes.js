const router = require("express").Router()
const c = require("../controllers/taks-cont")

router.post("/projects/:project_id/tasks", c.createTask)
router.get("/projects/:project_id/tasks", c.getTasks)
router.put("/tasks/:id", c.updateTask)
router.delete("/tasks/:id", c.deleteTask)

module.exports = router