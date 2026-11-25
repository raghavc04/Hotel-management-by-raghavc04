import Hotel from "../models/Hotel.js";
import Room from "../models/Room.js";
import { v2 as cloudinary } from 'cloudinary';


//api to create new room for hotel
export const createRoom = async (req, res) => {
    try {
        const {  roomType, pricePerNight, amenities } = req.body;
        const hotel = await Hotel.findOne({owner:req.user._id});
      if(!hotel){
        return res.status(404).json({ message: "Hotel not found" });
      }
      // Convert images to base64 strings (skip Cloudinary for now)
      const images = req.files.map(file => {
        return `data:${file.mimetype};base64,${file.buffer.toString('base64')}`;
      });

       // Parse amenities and extract only the ones that are true
       const amenitiesObj = JSON.parse(amenities);
       const selectedAmenities = Object.keys(amenitiesObj).filter(key => amenitiesObj[key] === true);

       await Room.create({
        hotel: hotel._id,
        roomType,
        pricePerNight: +pricePerNight,
        amenities: selectedAmenities,
        images,
       });
       res.json({ success: true, message: "Room created successfully" });
    } catch (error) {
        console.error("Error creating room:", error);
        res.status(500).json({ message: error.message });
    }
}

// api to get all rooms 
export const getRooms = async (req, res) => {
    try {
       const rooms = await Room.find({isAvailable: true}).populate({
        path: 'hotel',
        populate:{
            path: 'owner',
            select: 'name'
        }
       }).sort({createdAt: -1});
       res.json({ success: true, rooms });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}


// api to get all rooms for specific hotel
export const getOwnerRooms = async (req, res) => {
    try {
       const hotelData = await Hotel.findOne({owner: req.user._id});
       const rooms = await Room.find({hotel: hotelData._id.toString()}).populate('hotel');
       res.json({ success: true, rooms });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}


//api to toggle availability of a room
export const toggleRoomAvailability = async (req, res) => {
    try {
        const {roomId} = req.body;
        const roomData = await Room.findById(roomId);
        roomData.isAvailable = !roomData.isAvailable;
        await roomData.save();
        res.json({ success: true, message: "Room availability toggled successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}
