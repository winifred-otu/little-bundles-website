import React from 'react'
import './NewsletterBox.scss'
const NewsletterBox = () => {
  const onSubmitHandler = (e) => {
    e.preventDefault();
  }
  return (
    <div className='newsletter-box'>
      <p className='newsletter-box-title'>Subscribe now & get 20% off</p>
      <p className='newsletter-box-text'>Join our newsletter community to recieve information of latest arrivals and lots of discounts</p>
      <form action="" className='newsletter-form' onSubmit={onSubmitHandler}>
        <input type="email" placeholder='Enter your email' required className='newsletter-form-input' />
        <button type='submit' className='newsletter-form-submit'>SUBSCRIBE</button>
      </form>
    </div>
  )
}

export default NewsletterBox
