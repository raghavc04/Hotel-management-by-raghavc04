import express from "express";
import { registerHotel, getHotelByOwner } from "../controllers/hotelController.js";
import { protect } from "../middleware/authMiddleware.js";

const hotelRouter = express.Router();

hotelRouter.get('/', protect, getHotelByOwner)
hotelRouter.post('/', protect, registerHotel)

export default hotelRouter;