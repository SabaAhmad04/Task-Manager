const express = require('express')
const app = express()
const tasksRouter = require('./routes/tasks')
const db = require('./db/db')

// middleware
app.use(express.json())

// init db then start server
const PORT = process.env.PORT || 5000

async function start() {
  await db.init() // ensure JSON file exists and loaded
  app.use('/api/tasks', tasksRouter)

  // health route
  app.get('/', (req, res) => res.send('Task Management API is running'))

  app.listen(PORT, () => {
    console.log(`Server started on http://localhost:${PORT}`)
  })
}

start().catch(err => {
  console.error('Failed to start server', err)
  process.exit(1)
})
