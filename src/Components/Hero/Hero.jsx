import React from 'react'
import './Hero.scss'
import { icons } from '../../assets/assets'
import { Link } from 'react-router-dom'

const Hero = () => {
    return (
        <div className='hero'>
            {/* Hero left side */}
            <div className='hero-leftside'>
                <div className='hero-leftside-text'>
                    <p className='welcome-note'>Welcome to Little Bundles</p>
                    <p className='welcome-subnote'>Your number one online baby store.</p>
                    <p className='welcome-description'>Check out our collections for your lovely babies. We restock our
                        store weekly with new products and styles. 
                    </p>
                </div>
                <Link to={'/collections'}><button className='shop-now'>Shop Now</button></Link>
            </div>
            {/* Hero right side */}
            <div className='hero-rightside'>
                <div className='hero-images'>
                    <img className='hero-image1' src={icons.hero_image1} alt="A baby wrapped in a towel" />
                    <img className='hero-image2' src={icons.hero_image2} alt="A baby wrapped in a towel" />
                </div>
            </div>
        </div >
    )
}

export default Hero
