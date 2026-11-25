
import React from 'react'
import HotelCard from './HotelCard'
import Title from './Title'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '@/context/AppContext'

const FeatureDestination = () => {
  const {rooms, navigate} = useAppContext()

  return rooms.length > 0 && (
    <div className='flex flex-col items-center px-6 md:px-16 lg:px-24 bg_slate-50 py-20'>

      <Title title="Featured Destinations" subTitle="Explore our most popular destinations" />
      <div className='flex flex-wrap items-center justify-center gap-6 mt-20'>
        {rooms.slice(0,4).map((room, index) => (
          <HotelCard key={room._id} room={room} index={index}/>
        ))}
      </div>
      <button onClick={() => {navigate('/rooms'); scrollTo(0, 0)}} className='bg-white text-black px-6 py-2 rounded-full mt-10 cursor-pointer transition-all duration-300 hover:bg-primary hover:text-white text-sm font-medium'>
        View All Destinations
      </button>
    </div>
  )
}

export default FeatureDestination
