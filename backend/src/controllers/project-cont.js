const Project = require("../models/Project")
const Task = require("../models/Task")

exports.createProject = async (req, res) => {
  try {
    const { name, description } = req.body

    if (!name || typeof name !== "string") {
      return res.status(400).json({ message: "Project name required" })
    }

    const project = await Project.create({ name, description })

    res.status(201).json(project)
  } catch (e) {
    res.status(500).json({ message: e.message })
  }
}

exports.getProjects = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1
    const limit = parseInt(req.query.limit) || 10
    const skip = (page - 1) * limit

    const total = await Project.countDocuments()

    const projects = await Project.find()
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 })

    const result = await Promise.all(
      projects.map(async (p) => {
        const tasks = await Task.find({ project_id: p._id })

        const doneTasks = tasks.filter(t => t.status === "done").length

        return {
          ...p._doc,
          totalTasks: tasks.length,
          doneTasks,
          isCompleted: tasks.length > 0 && doneTasks === tasks.length
        }
      })
    )

    res.json({
      total,
      page,
      createdAt: new Date(),
      totalPages: Math.ceil(total / limit),
      results: result
    })
  } catch (e) {
    res.status(500).json({ message: e.message })
  }
}

exports.getProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)

    if (!project) {
      return res.status(404).json({ message: "Project not found" })
    }

    res.json(project)
  } catch (e) {
    res.status(500).json({ message: e.message })
  }
}

exports.updateProject = async (req, res) => {
  try {
    const { name, description } = req.body

    if (!name) {
      return res.status(400).json({ message: "Name required" })
    }

    const project = await Project.findByIdAndUpdate(
      req.params.id,
      { name, description },
      { new: true }
    )

    res.json(project)
  } catch (e) {
    res.status(500).json({ message: e.message })
  }
}

exports.deleteProject = async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id)
    res.json({ message: "Project deleted" })
  } catch (e) {
    res.status(500).json({ message: e.message })
  }
}