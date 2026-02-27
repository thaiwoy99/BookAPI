require('dotenv').config
const express = require('express')
const app = express()
const ConnectToDb = require('./database/db')
const bookRoutes = require('./routes/book-routes')
const Port = process.env.PORT || 3000

ConnectToDb()

app.use(express.json())
app.use('/api', bookRoutes)

app.listen(Port ,()=>{
    console.log(`server is running on port ${Port}`)
})
