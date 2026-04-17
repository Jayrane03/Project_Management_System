const router = require("express").Router()
const c = require("../controllers/project-cont")
const authMiddleware = require("../middleware/auth")
router.post("/projects", authMiddleware ,c.createProject)
router.get("/projects", authMiddleware, c.getProjects)
router.get("/projects/:id", authMiddleware,c.getProject)
router.put("/projects/:id", authMiddleware,c.updateProject)
router.delete("/projects/:id", authMiddleware,c.deleteProject)

module.exports = router