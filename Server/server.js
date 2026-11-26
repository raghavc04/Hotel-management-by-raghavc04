import express from "express";
import "dotenv/config";
import cors from "cors";
import connectDB from "./config/db.js";
import { clerkMiddleware, requireAuth } from "@clerk/express";
import clerkWebhooks from "./controllers/clerkWebhooks.js";
import userRouter from "./routes/userRoutes.js";
import hotelRouter from "./routes/hotelRoutes.js";
import connectCloudinary from "./config/cloudinary.js";
import roomRouter from "./routes/roomRoutes.js";
import bookingRouter from "./routes/bookingRoutes.js";
import { stripeWebhooks } from "./controllers/stripeWebhooks.js";

// Connect to database
connectDB();
connectCloudinary();

const app = express();

app.use(cors()); // Enable CORS

// Middleware
app.use(express.json());
app.use(clerkMiddleware());

// API to listen for Clerk webhook
app.use("/api/clerk", clerkWebhooks);
//api to listen stripe webhooks
app.use("/api/stripe", express.raw({type: 'application/json'}), stripeWebhooks);

// Root API
app.get("/", (req, res) => {
    res.send("API IS working");
});

// API Routes
app.use("/api/user", userRouter);
app.use("/api/hotels", hotelRouter);
app.use("/api/rooms", roomRouter);
app.use("/api/bookings", bookingRouter);

// Start server locally
const PORT = process.env.PORT || 3000;

if (process.env.NODE_ENV !== "production") {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

// Export for Vercel
export default app;
