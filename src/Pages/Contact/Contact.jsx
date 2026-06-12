import React from 'react'
import './Contact.scss'
import Title from '../../Components/Title/Title'
import { icons } from '../../assets/assets'
import NewsletterBox from '../../Components/NewsletterBox/NewsletterBox'

const Contact = () => {
  return (
    <div className='contact'>
      <div className='contact-title-container'>
        <div className='empty'></div>
        <div className='contact-title'>
          <Title text1={'CONTACT'} text2={'US'} />
        </div>
      </div>
      <div className='contact-container'>
        <img src={icons.contact_us} alt="workplace" />
        <section className='contact-content'>
          <b>Drop your query!</b>
          <div className='contact-message'>

            <div className='contact-customer-name'>
              <input type="text" placeholder='First name' />
              <input type="text" placeholder='Last name' />
            </div>
            <input type="email" placeholder='Email' />
            <textarea rows={5} cols={40} placeholder='How can we help you?' />
           <input type="button" defaultValue={'Send'} className='submit-message'/>
          </div>
          <b>Our Shop</b>
          <div className='contact-location'>
            <p>444 Afikpo Road <br/> Salt of the Nation House, Ebonyi, Nigeria</p>
            <div className='contact-reach-out'>
              <p><a href="tel:+234-806-2345-671">Call us at (234)806-2345-671</a></p>
              <p><a href="mailto:hello@littlebundles.com">hello@littlebundles.com</a></p>
            </div>
          </div>
        </section>

      </div>

      <div className='contact-affiliate-job'>
        <div className='affiliate-title'>
          <Title text1={'EARN'} text2={'WITH US'} />
        </div>
        <div className='affiliate-job'>
          <p className='affiliate-job-text'>Join our team of affiliates and limitless income. Our program is free and you do not need a technical
            skill to Join. As our affiliates, you will generate sales and traffic for our websites and earn attractive
            commisions. 
          </p>
          <button>BECOME AN AFFILIATE</button>
        </div>
      </div>
      <div className='about-newsletter'>
        <NewsletterBox />
      </div>
    </div>
  )
}

export default Contact
