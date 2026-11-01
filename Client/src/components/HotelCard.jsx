import { assets } from "@/assets/assets";
import React from "react";
import { Link } from "react-router-dom";

const HotelCard = ({ room, index }) => {
  return (
    <Link
      to={"/rooms/" + room._id}
      onClick={() => scrollTo(0, 0)}
      key={room._id}
      className="relative max-w-70 w-full rounded-xl overflow-hidden bg-white text-gray-500/90 shadow-[0_0_10px_rgba(0,0,0,0.1)]"
    >
      <img src={room.images[0]} alt=""  />
      {index % 2 == 0 && <p className="px-3 py-1 absolute top-2 left-2 bg-white rounded-full text-gray-800 text-xs font-medium">Best Seller</p>}
      <div className="p-4 pt-5">
        <div className="flex items-center justify-between">
          <p className="font-medium font-playfair text-xl text-gray-500">{room.hotel.name}</p>
          <div className="flex items-center gap-1">
            <img src={assets.starIconFilled} alt="" />
          </div>
        </div>
        <div>
<img src={assets.locationIcon} alt="location" />
<span>
  {room.hotel.adresss}
</span>
        </div>
        <div className="flex items-center justify-between mt-4">
<p><span className="text-xl text-gray-800">${room.pricePerNight}</span> / night</p>
<button className="px-4 py-2 text-sm font-medium border border-gray-400 rounded hover:bg-gray-50 transition-all cursor-pointer">
  Book Now
</button>
        </div>
      </div>
    </Link>
  );
};

export default HotelCard;
