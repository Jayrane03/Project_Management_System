const router = require("express").Router()
const c = require("../controllers/project-cont")

router.post("/projects", c.createProject)
router.get("/projects", c.getProjects)
router.get("/projects/:id", c.getProject)
router.put("/projects/:id", c.updateProject)
router.delete("/projects/:id", c.deleteProject)

module.exports = router