import React from 'react'
import './About.scss'
import Title from '../../Components/Title/Title'
import { icons } from '../../assets/assets'
import { services } from '../../assets/assets'
import { Link } from 'react-router-dom'


const About = () => {
  return (
    <div className='about'>
      <div className='about-title-container'>
        <div className='empty'></div>
        <div className='about-title'>
          <Title text1={'ABOUT'} text2={'LITTLE BUNDLES'}></Title>
        </div>
      </div>

      <div className='about-container'>
        <img src={icons.hero_image2} alt="Baby cloth" />
        <div className='about-text'>
          <p>
            Little Bundles is an online retail shop that deals with baby oufits.
            We are a thriving e-commerce business and pride ourselves in selling quality
            baby outfits. Don't forget to subscribe to our newsletter they are packed with exiting
            information.
          </p>
          {/* <p>We are a thriving e-commerce business and pride ourselves in selling quality
            baby outfits. 
          </p> */}
          <b>Why our customers love us</b>
          <div className='about-service'>
            <p>
              Little Bundles ensures customer satisfaction is paramount in every transaction.
              And so pride ourselves not only in selling quality baby outfits but also in
              offering:
            </p>
            <div className='about-service-container' >
              {services.map((service, index) => (
                <div key={index} className='about-service-content'>
                  <li className=''>{service.name}</li>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className='about-what-we-deliver'>
        <div className='about-second-title'>
          <Title text1={'WHAT'} text2={'WE DELIVER'} />
        </div>
        <div className='what-we-deliver'>
          <p className='what-we-deliver-text'>We have various collections for you to choose from. We are a thriving e-commerce business and pride ourselves in selling quality
            baby outfits. All collectionsencompass the different categories for the different genders. We have various collections for you to choose from. All collections
            encompass the different categories for the different genders. These
            categories include:
          </p>
          <div className='about-categories'>
            <Link to={'/collections'}><p>Baby Clothes</p></Link>
            <Link to={'/collections'}><p>Baby Bibs</p></Link>
            <Link to={'/collections'}><p>Baby Shoes</p></Link>
            <Link to={'/collections'}><p>Baby Socks</p></Link>
            <Link to={'/collections'}><p>Baby Toys</p></Link>
          </div>
        </div>
      </div>
      {/* <div className='about-newsletter'>
        <NewsletterBox />
      </div> */}
    </div>
  )
}

export default About
