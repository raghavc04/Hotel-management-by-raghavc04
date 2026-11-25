import React from "react";
import { cities } from "../assets/cities";
import { assets } from "../assets/assets";
import { useAppContext } from "@/context/AppContext";

const Hero = () => {

  const {navigate, getToken, axios, setSearchedCities} = useAppContext();
  const [destination, setDestination] = React.useState("");

  const onSearch = async (e) => {
    e.preventDefault();
    navigate(`/rooms?destination=${destination}`)
    //call api to save recent search cities
    await axios.post('/api/user/store-recent-search', { recentSearchedCity:destination }, {
      headers: {
        'Authorization': `Bearer ${await getToken()}`
      }
    })
    //addd destination to searchedCities max 3 recent search cities
    setSearchedCities((prevSearchedCities) => {
      const updatedSearchedCities = [...prevSearchedCities, destination];
      if(updatedSearchedCities.length > 3) {
        updatedSearchedCities.shift();
      }
      return updatedSearchedCities;
    })
  };

  return (
    <div className='flex flex-col items-start justify-center px-6 md:px-16 lg:px-24 xl:px-32 text-white bg-[url("/src/assets/heroImage.png")] bg-no-repeat bg-cover bg-center h-screen'>
      <p className="bg-[#49B9FF]/50 px-3.5 py-1 rounded-full mt-20">
        The Ultimate Hotel Experience
      </p>
      <h1 className="font-playfair text-2xl md:text-5xl md:text-[56px] md:leading-14 font-bold md:font-extrabold max-w-xl mt-4">
        Book Your Perfect Stay. The Best Hotels, Resorts, and Vacation Rentals
        at Unbeatable Prices.
      </h1>
      <p className="max-w-130 mt-2 text-sm md:text-base">
        Unlock exclusive deals, earn rewards, and enjoy seamless booking with
        our trusted platform. The Best Hotels, Resorts, and Vacation Rentals at
        Unbeatable Prices.
      </p>

      <form onSubmit={onSearch} className="bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-2xl px-6 py-5 mt-8 flex flex-col md:flex-row md:items-center gap-4 max-md:mx-auto shadow-2xl">
        <div className="flex-1">
          <div className="flex items-center gap-2 text-sm font-medium">
            <img src={assets.calenderIcon} alt="" className="h-4 invert" />
            <label htmlFor="destinationInput">Destination</label>
          </div>
          <input
            onChange={(e) => setDestination(e.target.value)}
            value={destination}
            list="destinations"
            id="destinationInput"
            type="text"
            className="bg-white/10 border border-white/30 rounded-lg px-3 py-2 mt-1.5 text-sm outline-none text-white w-full"
            placeholder="Type here"
            required
          />
          <datalist id="destinations">
            {cities.map((city, index) => (
              <option key={index} value={city} />
            ))}
          </datalist>
        </div>

        <div>
          <div className="flex items-center gap-2 text-sm font-medium">
            <img src={assets.calenderIcon} alt="" className="h-4 invert" />
            <label htmlFor="checkIn">Check in</label>
          </div>
          <input
            id="checkIn"
            type="date"
            className="bg-white/10 border border-white/30 rounded-lg px-3 py-2 mt-1.5 text-sm outline-none text-white"
          />
        </div>

        <div>
          <div className="flex items-center gap-2 text-sm font-medium">
            <img src={assets.calenderIcon} alt="" className="h-4 invert" />
            <label htmlFor="checkOut">Check out</label>
          </div>
          <input
            id="checkOut"
            type="date"
            className="bg-white/10 border border-white/30 rounded-lg px-3 py-2 mt-1.5 text-sm outline-none text-white"
          />
        </div>

        <div className="flex md:flex-col max-md:gap-2 max-md:items-center">
          <label htmlFor="guests" className="text-sm font-medium">
            Guests
          </label>
          <input
            min={1}
            max={4}
            id="guests"
            type="number"
            className="bg-white/10 border border-white/30 rounded-lg px-3 py-2 mt-1.5 text-sm outline-none max-w-16 text-white"
            placeholder="0"
          />
        </div>

        <button className="flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-orange-400 to-pink-500 hover:from-orange-500 hover:to-pink-600 py-3 px-6 text-white font-medium cursor-pointer max-md:w-full max-md:py-2.5 transition-all duration-300 shadow-lg hover:shadow-xl">
          <img src={assets.searchIcon} alt="" className="h-4 invert" />
          <span>Search</span>
        </button>
      </form>
    </div>
  );
};

export default Hero;
