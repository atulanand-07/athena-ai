import express from "express"
import dotenv from "dotenv"


import connectDB from "./config/db.config.js"
import authRoutes from "./routes/auth.route.js"


dotenv.config()

const PORT = process.env.PORT || 8001

const app = express()

app.use(express.json())

app.use("/", authRoutes)

app.get("/", (req, res) => {
    res.json({
        message: "Hello from Auth!"
    })
})

const start = async () => {
    try {
        await connectDB()
        app.listen(PORT, () => {
            console.log(`Auth started at port : ${PORT}`)
        })
    } catch (error) {
        console.error("Auth service failed to start:", error.message)
        process.exit(1)
    }
}

start()
