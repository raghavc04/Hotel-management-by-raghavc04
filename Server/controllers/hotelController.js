import Hotel from '../models/Hotel.js'
import User from '../models/User.js'



export const registerHotel = async (req, res) => {
    try {
        const { name, address, contact, city } = req.body;
        const owner = req.user._id;

        //check if user already registered
        const hotel = await Hotel.findOne({ owner });
        if(hotel) {
            return res.status(400).json({ message: "User already registered" });
        }
      await Hotel.create({
        name,
        address,
        contact,
        owner,
        city
      })
      await User.findByIdAndUpdate(owner, { role: "hotelOwner" })
      res.json({ success: true, message: "Hotel registered successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export const getHotelByOwner = async (req, res) => {
    try {
        const owner = req.user._id;
        const hotel = await Hotel.findOne({ owner });
        
        if (hotel) {
            res.json({ success: true, hotel });
        } else {
            res.json({ success: true, hotel: null });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}