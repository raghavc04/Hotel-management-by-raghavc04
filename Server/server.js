import express from "express"
import "dotenv/config"
import cors from "cors"
import connectDB from "./config/db.js"
import { clerkMiddleware} from '@clerk/express'
import clerkWebhooks from './controllers/clerkWebhooks.js'
import userRouter from './routes/userRoutes.js'

// connect to database
connectDB();

const app = express()
app.use(cors()) //enable cors

//middleware
app.use(express.json());
app.use(clerkMiddleware());

// api to listen clerk webhook
app.use("/api/clerk", clerkWebhooks)

app.get("/", (req, res) => {
    res.send("API IS working")
})
app.use("/api/user", userRouter)

// Export for Vercel
export default app
