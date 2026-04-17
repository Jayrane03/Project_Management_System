const Task = require("../models/Task")

exports.createTask = async (req, res) => {
  try {
    const { title, description, status, priority, due_date } = req.body

    if (!title || typeof title !== "string") {
      return res.status(400).json({ message: "Valid title required" })
    }

    if (status && !["todo", "in-progress", "done"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" })
    }

    if (priority && !["low", "medium", "high"].includes(priority)) {
      return res.status(400).json({ message: "Invalid priority" })
    }

    const task = await Task.create({
      project_id: req.params.project_id,
      title,
      description,
      status,
      priority,
      due_date
    })

    res.status(201).json(task)
  } catch (e) {
    res.status(500).json({ message: e.message })
  }
}

exports.getTasks = async (req, res) => {
  try {
    const { project_id } = req.params
    const { status, sort } = req.query

    let filter = { project_id }

    if (status) {
      filter.status = status
    }

    let sortOption = {}

    if (sort === "due_date") {
      sortOption = { due_date: 1 }
    }

    const tasks = await Task.find(filter).sort(sortOption)

    res.json(tasks)
  } catch (e) {
    res.status(500).json({ message: e.message })
  }
}

exports.updateTask = async (req, res) => {
  try {
    const { status, priority } = req.body

    if (status && !["todo", "in-progress", "done"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" })
    }

    if (priority && !["low", "medium", "high"].includes(priority)) {
      return res.status(400).json({ message: "Invalid priority" })
    }

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )

    res.json(task)
  } catch (e) {
    res.status(500).json({ message: e.message })
  }
}

exports.deleteTask = async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id)
    res.json({ message: "Task deleted" })
  } catch (e) {
    res.status(500).json({ message: e.message })
  }
}