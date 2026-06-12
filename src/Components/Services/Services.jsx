import React, { useEffect, useState } from 'react'
import './Services.scss'
import { services } from '../../assets/assets'

const Services = () => {
  const [currentService, setCurrentService] = useState(0);

  useEffect(() => {
    setTimeout(() => {
      return setCurrentService(() => currentService === services.length - 1 ? 0 : currentService + 1);
    }, 1000);
    // setTimeout(() => {
    //   return setCurrentService(() => (currentService + 1) % services.length) 12.25, 24.5, 36.75, 49
    // }, 2000);
    return () => {
      clearTimeout;
      console.log('Interval cleared')
    }
  }, [currentService])
  return (
    <div className='services'>
      <div className='service-wrapper' style={{ transform: `translateX(-${currentService * 12.25}%)` }}>
        {services.map((service, index) => (
          <div key={index} className='service'>
            <p className='service-icon-container'><span className='service-icon'><service.icon size={20} style={{color:"rgba(51, 51, 51, 0.8)"}}/></span></p>
            <div className='service-tags'>
              <p className='service-name'>{service.name}</p>
              <p className='service-description'>{service.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className='service-wrapper-small service-wrapper-small-vert' >
        {services.map((service, index) => (
          <div key={index} className='service'>
            <p className='service-icon-container'><span className='service-icon'><service.icon size={20} style={{color:"rgba(51, 51, 51, 0.8)"}}/></span></p>
            <div className='service-tags'>
              <p className='service-name'>{service.name}</p>
              <p className='service-description'>{service.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Services



{/* <div className='services'>
        {services.map((service, index) => (
          <div key={index} className='service'>
            {currentService === index && (
              <>
                <p className='service-icon-container'><span className='service-icon'><service.icon size={30} /></span></p>
                <div className='service-tags'>  
                  <p className='service-name'>{service.name}</p>
                  <p className='service-decription'>{service.description}</p>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
 */}


{/* <div>
      {services.map((service, index) => (
        <>
        {service.data.map((item, index)=> (
          <div key={index}>
            <span><item.icon /></span>
            <p>{item.name}</p>
            <p>{item.description}</p>
          </div>
        ))}
        </>
      ))}
    </div> */}
