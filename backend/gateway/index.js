import express from "express"
import dotenv from "dotenv"
import proxy from "express-http-proxy"
import cors from "cors"
import cookieParser from "cookie-parser"
import { getCurrentUser } from "./controllers/user.controller.js"
import protect from "./middleware/auth.middleware.js"


dotenv.config()

const PORT = process.env.PORT || 8000

const app = express()

app.use(cors({
    origin:process.env.FRONTEND_URL,
    credentials:true
}))

app.use(cookieParser())

app.use("/api/auth", proxy(process.env.AUTH_SERVICE))
app.use("/api/me", protect, getCurrentUser)

app.get("/", (req, res) => {
    res.json({
        message: "Hello from Gateway!"
    })
})

app.listen(PORT, () => {
    console.log(`Gateway started at port : ${PORT}`);
})