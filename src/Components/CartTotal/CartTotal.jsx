import React, { useContext } from 'react'
import './CartTotal.scss'
import { ShopContext } from '../ShopContex/ShopContext';
import Title from '../Title/Title';

const CartTotal = () => {
    const {currency, delivery_fee, getCartAmount} = useContext(ShopContext)
  return (
    <div className='cart-total'> 
        <div className='cart-total-title'>
            <Title text1={'CART'} text2={'TOTALS'} />
        </div>
        <div className='cart-total-info'>
            <div className='cart-subtotal-fee'>
                <p>Subtotal</p>
                <p>{currency} {getCartAmount()}.00</p>
            </div>
            <hr />
            <div className='cart-shipping-fee'>
                <p>Shipping Fee</p>
                <p>{currency} {delivery_fee}.00</p>
            </div>
            <hr />
            <div className='cart-final-total'>
                <b>Total</b>
                <b>{currency} {getCartAmount() === 0 ? 0 : getCartAmount() + delivery_fee}.00</b>
            </div>
        </div>
    </div>
  )
}

export default CartTotal
