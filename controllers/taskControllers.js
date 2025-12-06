
const Task = require('../models/taskModels')

async function listTasks(req, res) {
  try {
    const tasks = await Task.getAllTasks()
    res.json({ success: true, data: tasks })
  } catch (err) {
    console.error(err)
    res.status(500).json({ success: false, message: 'Server error' })
  }
}

async function getTask(req, res) {
  try {
    const id = req.params.id
    const task = await Task.getTaskById(id)
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' })
    res.json({ success: true, data: task })
  } catch (err) {
    console.error(err)
    res.status(500).json({ success: false, message: 'Server error' })
  }
}

async function createTask(req, res) {
  try {
    const { title, description, status, priority } = req.body
    if (!title) return res.status(400).json({ success: false, message: 'Title is required' })
    const newTask = await Task.createTask({ title, description, status, priority })
    res.status(201).json({ success: true, data: newTask })
  } catch (err) {
    console.error(err)
    res.status(500).json({ success: false, message: 'Server error' })
  }
}

async function updateTask(req, res) {
  try {
    const id = req.params.id
    const updates = req.body
    const updated = await Task.updateTask(id, updates)
    if (!updated) return res.status(404).json({ success: false, message: 'Task not found' })
    res.json({ success: true, data: updated })
  } catch (err) {
    console.error(err)
    res.status(500).json({ success: false, message: 'Server error' })
  }
}

async function removeTask(req, res) {
  try {
    const id = req.params.id
    const deleted = await Task.deleteTask(id)
    if (!deleted) return res.status(404).json({ success: false, message: 'Task not found' })
    res.json({ success: true, message: 'Task deleted' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ success: false, message: 'Server error' })
  }
}

module.exports = { listTasks, getTask, createTask, updateTask, removeTask }
