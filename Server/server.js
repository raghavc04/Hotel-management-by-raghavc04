import express from "express"
import "dotenv/config"
import cors from "cors"
import connectDB from "./config/db.js"
import { clerkMiddleware} from '@clerk/express'
import clerkWebhooks from './controllers/clerkWebhooks.js'
import userRouter from './routes/userRoutes.js'
import hotelRouter from "./routes/hotelRoutes.js"
import connectCloudinary from "./config/cloudinary.js"
import roomRouter from "./routes/roomRoutes.js"
import bookingRouter from "./routes/bookingRoutes.js"

// connect to database
connectDB();
connectCloudinary();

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
app.use('/api/hotels', hotelRouter)
app.use('/api/rooms', roomRouter)
app.use('/api/bookings', bookingRouter)

// Export for Vercel
const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})
export default app
