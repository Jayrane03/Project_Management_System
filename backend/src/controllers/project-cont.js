const Project = require("../models/Project")
const Task = require("../models/Task")

exports.createProject = async (req, res) => {
  try {
    const { name, description } = req.body

    if (!name || typeof name !== "string") {
      return res.status(400).json({ message: "Project name required" })
    }

    const project = await Project.create({
      name,
      description,
      user_id: req.user.id
    })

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

    const total = await Project.countDocuments({
      user_id: req.user.id
    })

    const projects = await Project.find({
      user_id: req.user.id
    })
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
      totalPages: Math.ceil(total / limit),
      results: result
    })
  } catch (e) {
    res.status(500).json({ message: e.message })
  }
}

exports.getProject = async (req, res) => {
  try {
    const project = await Project.findOne({
      _id: req.params.id,
      user_id: req.user.id
    })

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

    const project = await Project.findOneAndUpdate(
      { _id: req.params.id, user_id: req.user.id },
      { name, description },
      { new: true }
    )

    if (!project) {
      return res.status(404).json({ message: "Project not found" })
    }

    res.json(project)
  } catch (e) {
    res.status(500).json({ message: e.message })
  }
}

exports.deleteProject = async (req, res) => {
  try {
    const project = await Project.findOneAndDelete({
      _id: req.params.id,
      user_id: req.user.id
    })

    if (!project) {
      return res.status(404).json({ message: "Project not found" })
    }

    res.json({ message: "Project deleted" })
  } catch (e) {
    res.status(500).json({ message: e.message })
  }
}