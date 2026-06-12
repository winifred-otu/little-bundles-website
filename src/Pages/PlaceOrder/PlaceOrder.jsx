import React, { useContext, useEffect, useState } from 'react';
import './PlaceOrder.scss';
import Title from '../../Components/Title/Title';
import CartTotal from '../../Components/CartTotal/CartTotal';
import { FaStripe } from 'react-icons/fa6';
import { BsBank } from 'react-icons/bs';
import { BiCreditCard } from 'react-icons/bi';
import { BsCash } from 'react-icons/bs';
import { IoIosArrowUp } from 'react-icons/io';
import { ShopContext } from '../../Components/ShopContex/ShopContext';

const PlaceOrder = () => {
  const [currentInfo, setCurrentInfo] = useState('');
  const [method, setMethod] = useState('cod')
  const { navigate } = useContext(ShopContext);
  const [delivery, setDelivery] = useState({
    firstname: '', lastname: "", email: "", phone: "", street: '', city: '',
    state: '', zipcode: '', country: ''
  })

  const handleChange = (e) => {
    setDelivery(() => ({ ...delivery, [e.target.name]: e.target.value }))
  }

  useEffect(() => {
    localStorage.setItem('delivery-info-little-bundles', JSON.stringify(delivery))
  })
  
  return (
    <main className='place-order'>
      {/* leftside */}
      <section className='place-order-leftside'>
        <div className='place-order-title'>
          <Title text1={'DELIVERY'} text2={'INFORMATION'} />
        </div>
        {/* billing-info */}
        <div className='billing-info'>
          <button className='billing-info-title' value={'billing'}
            onClick={() => setCurrentInfo(() => currentInfo === 'billing' ? null : 'billing')}>
            <Title text1={'Billing'} text2={'Information'} />
            <IoIosArrowUp className={`${currentInfo === 'billing' ? "" : 'rotate-billing-arrow'}`} />
          </button>

          <div style={{ display: currentInfo === "billing" ? 'flex' : 'none' }} className='billing-info-dropdown'>
            <div className='customer-name'>
              <input type="text" placeholder='First name' name='firstname'
                value={delivery.firstname} onChange={handleChange} />
              <input type="text" placeholder='Last name' name='lastname'
                value={delivery.lastname} onChange={handleChange} />
            </div>
            <input type="email" placeholder='Email address' />
            <input type="tel" placeholder='Phone' />
          </div>

        </div>

        {/* shipping-info */}
        <div className='shipping-info'>
          <button onClick={() => setCurrentInfo(() => currentInfo === 'shipping' ? null : 'shipping')}
            className='shipping-info-title'>
            <Title text1={'Shipping'} text2={'Information'} />
            <IoIosArrowUp className={`${currentInfo === 'shipping' ? "" : 'rotate-shipping-arrow'}`} />
          </button>
          <div style={{ display: currentInfo === 'shipping' ? 'flex' : 'none' }} className="shipping-info-dropdown">
            <input type="text" placeholder='Street' name='street'
              value={delivery.street} onChange={handleChange}/>
            <div className='customer-location'>
              <input type="text" placeholder='City' name='city'
                value={delivery.city} onChange={handleChange}/>
              <input type="text" placeholder='State' name='state'
                value={delivery.state} onChange={handleChange}/>
            </div>
            <div className='customer-code-country'>
              <input type="text" placeholder='Zipcode' name='zipcode'
                value={delivery.zipcode} onChange={handleChange}/>
              <input type="text" placeholder='Country' name='country'
                value={delivery.country} onChange={handleChange}/>
            </div>
          </div>
        </div>
        {/* payment-method-selection */}
        <div className='payment-method'>
          <button onClick={() => setCurrentInfo(() => currentInfo === 'payment' ? null : 'payment')}
            className='payment-method-title'>
            <Title text1={'Payment'} text2={'Method'} />
            <IoIosArrowUp className={`${currentInfo === 'payment' ? '' : 'rotate-payment-arrow'}`} />
          </button>

          <div className='payment-method-dropdown-large'>
            <div style={{ display: currentInfo === 'payment' ? 'flex' : 'none' }} className='payment-method-dropdown'>
              <div className='stripe check'>
                <div onClick={() => setMethod('stripe')} className='payment-icon'>
                  <p className={`payment-toggle ${method === 'stripe' ? 'active-payment' : ''}`}></p>
                  <FaStripe size={20} />
                </div>
                <p>Stripe payment</p>
              </div>
              <div className='bank check'>
                <div onClick={() => setMethod('bank-trf')} className='payment-icon'>
                  <p className={`payment-toggle ${method === 'bank-trf' ? 'active-payment' : ''}`}></p>
                  <BsBank size={20} />
                </div>
                <p>Bank transfer</p>
              </div>
              <div className='card check'>
                <div onClick={() => setMethod('card-pymt')} className='payment-icon'>
                  <p className={`payment-toggle ${method === 'card-pymt' ? 'active-payment' : ''}`}></p>
                  <BiCreditCard size={20} />
                </div>
                <p>Card payment</p>
              </div>
              <div className='cash check'>
                <div onClick={() => setMethod('cod')} className='payment-icon'>
                  <p className={`payment-toggle ${method === 'cod' ? 'active-payment' : ''}`}></p>
                  <BsCash size={20} />
                </div>
                <p>Cash on delivery</p>
              </div>
            </div>
          </div>

          <div className='payment-method-dropdown-hidden'>
            <div style={{ display: currentInfo === 'payment' ? 'grid' : 'none' }} className='payment-method-dropdown-small'>
              <div className='stripe check'>
                <div onClick={() => setMethod('stripe')} className='payment-icon'>
                  <p className={`payment-toggle ${method === 'stripe' ? 'active-payment' : ''}`}></p>
                  <FaStripe size={20} />
                </div>
                <p>Stripe payment</p>
              </div>
              <div className='bank check'>
                <div onClick={() => setMethod('bank-trf')} className='payment-icon'>
                  <p className={`payment-toggle ${method === 'bank-trf' ? 'active-payment' : ''}`}></p>
                  <BsBank size={20} />
                </div>
                <p>Bank transfer</p>
              </div>
              <div className='card check'>
                <div onClick={() => setMethod('card-pymt')} className='payment-icon'>
                  <p className={`payment-toggle ${method === 'card-pymt' ? 'active-payment' : ''}`}></p>
                  <BiCreditCard size={20} />
                </div>
                <p>Card payment</p>
              </div>
              <div className='cash check'>
                <div onClick={() => setMethod('cod')} className='payment-icon'>
                  <p className={`payment-toggle ${method === 'cod' ? 'active-payment' : ''}`}></p>
                  <BsCash size={20} />
                </div>
                <p>Cash on delivery</p>
              </div>
            </div>
          </div>
        </div>

        <div className='place-order-btn-container'>
          <button onClick={() => navigate('/orders')} className='place-order-btn'>PLACE ORDER</button>
        </div>
      </section>

      {/* rightside */}
      <section className='place-order-rightside'>
        <div className='place-order-cart-total'>
          <CartTotal style={{ width: '100%' }} />
        </div>
        {/* <div>
          {productName}
          <img src={image} alt='' />
        </div> */}
      </section>
    </main>
  )
}

export default PlaceOrder
