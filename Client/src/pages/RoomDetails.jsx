import {
  assets,
  facilityIcons,
  roomCommonData,
  roomsDummyData,

} from "@/assets/assets";
import StarRating from "@/components/StarRating";
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useAppContext } from "@/context/AppContext";
import toast from "react-hot-toast";


const RoomDetails = () => {
  const { id } = useParams();
  const {rooms, getToken, navigate , axios} = useAppContext();
  const [room, setRoom] = useState(null);
  const [mainImage, setMainImage] = useState(null);

  const[checkInDate, setCheckInDate] = useState("");
  const[checkOutDate, setCheckOutDate] = useState("");
  const [guests, setGuests] = useState(1);

  const[isAvailable, setIsAvailable] = useState(false);

  const checkAvailability = async () => {
    // TODO: Implement availability check logic
    try {
     // check is check in date is greater than check out date
     if(checkInDate > checkOutDate){
      toast.error("Check in date should be greater than check out date");
      return;
     }
     const {data} = await axios.post("/api/bookings/availability", {
      room: id,
      checkInDate,
      checkOutDate,
      guests
     });
     if(data.success){
      if(data.available){
        setIsAvailable(true);
        toast.success("Room is available");
      }else{
        setIsAvailable(false);
        toast.error("Room is not available");
      }
     } else {
      toast.error(data.message);
     }
    } catch (error) {
      toast.error("Failed to check availability");
    }
  };

  // onsubmit handler fn to checl availablity
  const onSubmitHandler = async (e) => {
    try {
      e.preventDefault();
      if(!isAvailable){
        return checkAvailability();
      } else{
        const {data} = await axios.post("/api/bookings/book", {
          room: id,
          checkInDate,
          checkOutDate,
          guests,
          PaymentMethod: "Cash",
          headers: {
            Authorization: `Bearer ${await getToken()}`
          }

        });
        if(data.success){
          toast.success("Booking created successfully");
          navigate("/bookings");
          window.scrollTo(0, 0);
        } else {
          toast.error(data.message);
        }
      }
      // await checkAvailability();
    } catch (error) {
      console.error("Error checking availability:", error);
    }
  };

  useEffect(() => {
    const room = rooms.find((room) => room._id === id);
    room && setRoom(room);
    room && setMainImage(room.images[0]);
  }, [rooms]);
  console.log("Host image URL:", room?.hotel?.owner?.image);

  return (
    room && (
      <div className="py-28 md:py-35 px-4 md:px-16 lg:px-24 xl:px-32">
        {/* room details */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-2">
          <h1 className="text-3xl md:text-4xl font-playfair">
            {room.hotel.name}
            <span className="text-sm font-inter">({room.roomType})</span>
          </h1>
          <p className="text-xs font-inter py-1.56 px-3 text-white bg-orange-500 rounded-full">
            30% OFF
          </p>
        </div>

        {/* room ratings */}
        <div className="flex items-center gap-2 mt-2">
          <StarRating />
          <p className="ml-2">200+ reviews</p>
        </div>

        {/* room adress */}
        <div className="flex items-center gap-1 text-gray-500 mt-2">
          <img src={assets.locationIcon} alt="location-icon" />
          <span>{room.hotel.address}</span>
        </div>

        {/* room images */}
        <div className="flex flex-col lg:flex-row mt-6 gap-6">
          {/* main image */}
          <div className="w-full lg:w-1/2">
            <img
              src={mainImage}
              alt="room image"
              className="w-full h-75 md:h-100 lg:h-125 rounded-xl shadow-lg object-cover"
            />
          </div>

          {/* other images */}
          <div className="grid grid-cols-2 gap-4 lg:w-1/2 w-full">
            {room?.images.length > 1 &&
              room.images
                .slice(0, 4)
                .map((image, index) => (
                  <img
                    onClick={() => setMainImage(image)}
                    key={index}
                    src={image}
                    alt="room image"
                    className={`w-full h-35 md:h-47.5 lg:h-60.5 rounded-xl shadow-md object-cover cursor-pointer ${
                      mainImage === image && "outline-3 outline-orange-500"
                    }`}
                  />
                ))}
          </div>
        </div>
        {/* room highlights */}
        <div className="flex flex-col md:flex-row md:justify-between mt-10">
          <div className="flex flex-col">
            <h1 className="text-3xl md:text-4xl font-playfair">
              Expereince Luxury Stay
            </h1>
            <div className="flex flex-wrap items-center mt-3 mb-6 gap-4">
              {room.amenities.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100"
                >
                  <img
                    src={facilityIcons[item]}
                    alt={item}
                    className="w-5 h-5"
                  />
                  <p className="text-xs">{item}</p>
                </div>
              ))}
            </div>
          </div>
          {/* room price */}
          <p className="text-2xl font-bold">${room.pricePerNight}/night</p>
        </div>
        {/* check in check out form */}
        <form onSubmit={onSubmitHandler} className="flex flex-col md:flex-row items-start md:items-center justify-between bg-white shadow-[0px_0px_20px_rgba(0,0,0,0.15)] p-6 rounded-xl mx-auto mt-16 max-w-6xl">
          <div className="flex flex-col flex-wrap md:flex-row items-start md:items-center gap-4 md:gap-10 text-gray-900">
            <div className="flex flex-col">
              <label htmlFor="checkInDate" className="font-medium">
                Check-In
              </label>
              <input
                onChange={(e) => setCheckInDate(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
                type="date"
                id="checkInDate"
                placeholder="Select check-in date"
                className="w-full rounded border border-gray-300 px-3 py-2 mt-1.5 outline-none"
                required
              />
            </div>

            <div className=" w-px h-15 bg-gray-300/70 max-md:hidden "></div>
            <div className="flex flex-col">
              <label htmlFor="checkOutDate" className="font-medium">
                Check-out
              </label>
              <input
                onChange={(e) => setCheckOutDate(e.target.value)}
                min={checkInDate}
                disabled={!checkInDate}
                type="date"
                id="checkOutDate"
                placeholder="Select check-out date"
                className="w-full rounded border border-gray-300 px-3 py-2 mt-1.5 outline-none"
                required
              />
            </div>

            <div className=" w-px h-15 bg-gray-300/70 max-md:hidden "></div>

            <div className="flex flex-col">
              <label htmlFor="guests" className="font-medium">
                Guests
              </label>
              <input
                onChange={(e) => setGuests(e.target.value)}
                value={guests}
                type="number"
                id="guests"
                min="1"
                max="10"
                placeholder="Select number of guests"
                className="border border-gray-300 rounded px-3 py-2 mt-1.5 outline-none"
                required
              />
            </div>
          </div>
          <button
            type="submit"
            className="bg-primary hover:bg-primary-dull actice:scale-95 transition-all text-white rounded-md max-md:w-full max-md:mt-6 md:px-25 py-3 md:py-4 text-base cursor-pointer"
          >
            {isAvailable ? "Book Now" : "Check Availability"}
          </button>
        </form>
        {/* common specifications */}
        <div className="mt-25 space-y-4">
          {roomCommonData.map((spec, index) => (
            <div key={index} className="flex items-start gap-2">
              <img
                src={spec.icon}
                alt={`${spec.title}-icon`}
                className="w-6.5"
              />

              <div>
                <p className="text-base">{spec.title}</p>
                <p className=" text-gray-600">{spec.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="max-w-3xl border-y border-gray-300 my-15 py-10 text-gray-600">
          <p>
            Guests will be thrilled by the top-notch bedroom facilities provided
            in our rooms. Our rooms are spacious and impeccably appointed,
            ensuring a comfortable and restful stay. Whether you're seeking a
            peaceful retreat or a cozy space to unwind, we have a room that
            suits your needs. Our rooms are equipped with modern amenities such
            as air conditioning, flat-screen TVs, and free Wi-Fi, allowing you
            to stay connected and enjoy a range of entertainment options. Book
            with us today and experience the hospitality that sets us apart.
          </p>
        </div>
        {/* hosted by */}
        <div className="flex flex-col items-start gap-4">
          <div className="flex gap-4">
            <img
              src={room.hotel.owner.image}
              alt="Host"
              className="h-14 w-14 md:h-18 md:w-18 rounded-full"
            />
          </div>

          <div>
            <p>Hosted By {room.hotel.name}</p>
            <div className="flex items-center mt-1">
              <StarRating />
              <p className="ml-2">150+ Ratings</p>
            </div>
          </div>
        </div>
        <button className="bg-primary hover:bg-primary-dull actice:scale-95 transition-all text-white rounded-md max-md:w-full max-md:mt-6 md:px-25 py-3 md:py-4 text-base cursor-pointer">
          Contact Now
        </button>
      </div>
    )
  );
};

export default RoomDetails;
