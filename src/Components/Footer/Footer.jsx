import React from 'react'
import './Footer.scss'
import { icons } from '../../assets/assets'
const Footer = () => {
  return (
    <div className='footer'>
      <div className='footer-container'>
        <div className='footer-leftside'>
          <img src={icons.little_bundles_logo1} alt="company's logo" />
          <p className='footer-leftside-text'>
            Little Bundles is an online retail shop that deals with baby oufits.
            We are a thriving e-commerce business and pride ourselves in selling quality
            baby outfits. Don't forget to subscribe to our newsletter they are packed with exiting 
            information.
          </p>
        </div>
        <div className='footer-middle'>
          <p className='footer-middle-title'>COMPANY</p>
          <ul className='footer-middle-list'>
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>
        <div className='footer-rightside'>
          <p className='footer-rightside-title'>REACH OUT TO US</p>
          <ul className='footer-rightside-list'>
            <li>+234 8067 987 0000</li>
            <li>hello@littlebundles.com</li>
          </ul>
        </div>
      </div>

      <div className='footer-copyright'>
        <hr />
        <p className='footer-copyright-text'>Copyright 2026@ littlebundles.com - All Right Reserved</p>
      </div>
    </div>
  )
}

export default Footer
