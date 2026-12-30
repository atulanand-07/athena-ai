import mongoose from "mongoose"

const connectDB = async () => {
    if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI is required to start the auth service.")
    }

    await mongoose.connect(process.env.MONGO_URI)
    console.log("Database connected.")
}

export default connectDB
