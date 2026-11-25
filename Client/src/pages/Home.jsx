import React from 'react'
import Hero from '../components/Hero'
import FeatureDestination from '../components/FeatureDestination'
import ExclusiveOffer from '../components/ExclusiveOffer'
import Testimonials from '../components/Testimonials'
import NewsLetter from '../components/NewsLetter'
import RecommmendedHotels from '@/components/RecommmendedHotels'

const Home = () => {
  return (
    <>
      <Hero/>
      <RecommmendedHotels/>
      <FeatureDestination/>
      <ExclusiveOffer/>
      <Testimonials/>
      <NewsLetter/>
    </>
  )
}

export default Home
