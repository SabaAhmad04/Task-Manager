
const { Low } = require('lowdb')
const { JSONFile } = require('lowdb/node')
const path = require('path')

const file = path.join(__dirname, '..', 'data', 'tasks.json')
const adapter = new JSONFile(file)
const db = new Low(adapter)

// Ensure data is loaded before use
async function init() {
  await db.read()
  db.data = db.data || { tasks: [] }
  await db.write()
}

async function getData() {
  await db.read()
  return db.data
}

async function writeData(data) {
  db.data = data
  await db.write()
}

module.exports = { init, getData, writeData }
