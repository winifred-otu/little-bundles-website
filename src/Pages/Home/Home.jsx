import React from 'react'
import Hero from '../../Components/Hero/Hero'
import NewestCollection from '../../Components/NewestCollection/NewestCollection'
import Services from '../../Components/Services/Services'
import MostLovedCategories from '../../Components/MostLovedCategories/MostLovedCategories'
import NewsletterBox from '../../Components/NewsletterBox/NewsletterBox'

const Home = () => {
  return (
    <div>
      <Hero />
      <Services/>
      <NewestCollection/>
      <MostLovedCategories />
      <NewsletterBox />
    </div>
  )
}

export default Home
