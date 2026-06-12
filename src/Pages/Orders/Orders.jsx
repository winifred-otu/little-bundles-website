import React, { useContext, useState } from 'react'
import './Orders.scss';
import { ShopContext } from '../../Components/ShopContex/ShopContext';
import Title from '../../Components/Title/Title';


const Orders = () => {
  const { products, currency } = useContext(ShopContext);
  const [date, setDate] = useState('');

  return (
    <div className='orders'>
      <div className='orders-title'>
        <Title text1={'MY'} text2={'ORDERS'} />
      </div>
      <div className='orders-products'>
        {products.slice(1, 4).map((item, index) => (
          <div key={index} className='ordered-product-container'>
            <div className='ordered-product'>
              <img src={item.image[0]} alt="" className='ordered-product-img' />

              <div className='ordered-product-description'>
                <p className='ordered-product-name'>{item.name}</p>
                <div className='orders-price-qty-size'>
                  <p className='ordered-product-price'>{currency} {item.price}</p>
                  <p className='ordered-product-qty'>Quantity: 1</p>
                  <p className='ordered-product-size'>Size: up to 3mths</p>
                </div>
                <p className='orders-date'>Date: <span>{new Date(item.date).toLocaleDateString()}</span></p>
                {/* <p className='orders-date'>Date: <span>20, Feb 2026</span></p> */}
              </div>
            </div>
            <div className='orders-ship-track'>
              <div className='orders-success-container'>
                <p className='orders-bullet'></p>
                <p className='success-shipping-text'>Ready to ship</p>
              </div>
              <button className='track-orders-btn'>Track Order</button>
            </div>
          </div>

        ))}
      </div>

    </div>
  )
}

export default Orders
