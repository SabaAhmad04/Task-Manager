const express = require('express')
const router = express.Router()
const ctrl = require('../controllers/taskControllers')

// GET /api/tasks
router.get('/', ctrl.listTasks)

// GET /api/tasks/:id
router.get('/:id', ctrl.getTask)

// POST /api/tasks
router.post('/', ctrl.createTask)

// PUT /api/tasks/:id
router.put('/:id', ctrl.updateTask)

// DELETE /api/tasks/:id
router.delete('/:id', ctrl.removeTask)

module.exports = router
