import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/db.config.js"


dotenv.config()

const PORT = process.env.PORT || 8001

const app = express()

app.get("/", (req, res) => {
    res.json({
        message: "Hello from Auth!"
    })
})

app.listen(PORT, () => {
    console.log(`Auth started at port : ${PORT}`);
    connectDB()
})