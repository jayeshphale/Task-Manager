require('dotenv').config()
const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const User = require('./models/User')
const Task = require('./models/Task')

const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/dehurdle'

const seed = async () => {
  await mongoose.connect(MONGO)
  console.log('Connected to DB')
  await User.deleteMany({})
  await Task.deleteMany({})

  const salt = await bcrypt.genSalt(10)
  const hash = await bcrypt.hash('password', salt)

  const user = await User.create({ name: 'Demo User', email: 'demo@example.com', password: hash })

  const sampleTasks = [
    { title: 'Complete Project Setup', description: 'Configure backend, frontend, and environment variables.', status: 'done', user: user._id },
    { title: 'Implement Authentication', description: 'Create JWT authentication and secure APIs.', status: 'in-progress', user: user._id },
    { title: 'Build Dashboard UI', description: 'Create task listing, filtering, and CRUD operations.', status: 'todo', user: user._id },
    { title: 'Deploy Application', description: 'Deploy backend to AWS EC2 using PM2.', status: 'todo', user: user._id },
    { title: 'Write Documentation', description: 'Prepare README, setup instructions, and API documentation.', status: 'todo', user: user._id },
  ]

  await Task.insertMany(sampleTasks)

  console.log('Seed complete')
  process.exit(0)
}

seed().catch(err => { console.error(err); process.exit(1) })
