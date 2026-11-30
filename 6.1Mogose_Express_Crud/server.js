import express from 'express'
import mongoose from "mongoose"
import studentRoutes from './routes/studentRoutes.js'

const app = express();

app.use(express.json())
app.use('/student', studentRoutes)

mongoose.connect('mongodb://localhost:27017/studentExpDB')
.then(()=>{
    console.log("Mongodb connected successfully")

    app.listen(3000, ()=>{
        console.log("Server is running on http://localhost/3000")
    })
})
.catch(error=>{
    console.error("MongoDB connection failed:", error)
})

