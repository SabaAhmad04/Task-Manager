// Single place for task-related data operations.

const db = require('../db/db')
const { nanoid } = require('nanoid') // tiny unique id generator

async function getAllTasks() {
  const data = await db.getData()
  return data.tasks
}

async function getTaskById(id) {
  const tasks = await getAllTasks()
  return tasks.find(t => t.id === id) || null
}

async function createTask({ title, description = '', status = 'pending', priority = 'low' }) {
  const newTask = {
    id: nanoid(8),
    title,
    description,
    status, 
    priority, 
    createdAt: new Date().toISOString()
  }
  const data = await db.getData()
  data.tasks.push(newTask)
  await db.writeData(data)
  return newTask
}

async function updateTask(id, updates = {}) {
  const data = await db.getData()
  const idx = data.tasks.findIndex(t => t.id === id)
  if (idx === -1) return null
  const updated = { ...data.tasks[idx], ...updates, updatedAt: new Date().toISOString() }
  data.tasks[idx] = updated
  await db.writeData(data)
  return updated
}

async function deleteTask(id) {
  const data = await db.getData()
  const idx = data.tasks.findIndex(t => t.id === id)
  if (idx === -1) return false
  data.tasks.splice(idx, 1)
  await db.writeData(data)
  return true
}

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
}
