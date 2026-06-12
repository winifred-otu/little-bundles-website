import React, { useContext, useEffect, useState } from 'react';
import './Cart.scss';
import { ShopContext } from '../../Components/ShopContex/ShopContext';
import Title from '../../Components/Title/Title';
import { FaTrashCan } from 'react-icons/fa6';
import CartTotal from '../../Components/CartTotal/CartTotal';

const Cart = () => {
  const {products, currency, cartItems, updateQuantity, 
  navigate} = useContext(ShopContext);
  const [cartData, setCartData] = useState([]);
  const [order, setOrder] = useState([])

  useEffect(() => { 
    const tempData = []
    for(const items in cartItems){
      for(const item in cartItems[items]){
        if(cartItems[items][item] > 0){
          tempData.push({
            _id:items,
            size: item,
            quantity: cartItems[items][item],
          })
        }
      }
    }
    console.log(tempData)
    setCartData(tempData)
    localStorage.setItem('tempData-little-bundles', JSON.stringify(tempData))
  }, [cartItems])
  return (
    <div className='cart'>
      <div className='cart-title'>
        <Title text1={'YOUR'} text2={'CART'}/>
      </div>
      {cartData.map((item, index)=> {
        const productData = products.find(product => product._id === item._id);
        
        localStorage.setItem('productData-little-bundles', JSON.stringify(productData))
        return(
          <div className='cart-container' key={index}>
            <div className='cart-info'>
              <img src={productData.image[0]} alt={productData.name} className='cart-item-image' />
              <div className='cart-description'>
                 <p className='cart-item-name'>{productData.name}</p>
                 <div className='cart-price-size'>
                  <p className='cart-item-price'>{currency}{productData.price}</p>
                  <p className='cart-item-size'>{item.size}</p>
                 </div>
              </div>
            </div>
            <input className='cart-item-qty' type="number" min={1} defaultValue={item.quantity} 
            onChange={(e) => e.target.value === '' || e.target.value === '0' ? 
            null : updateQuantity(item._id, item.size, Number(e.target.value))}/>
            
            <FaTrashCan onClick={() => updateQuantity( item._id, item.size,0)} className='cart-item-delete'/>
          </div>
        )
      })}

      <div className='cart-total-container'>
        <div className='cart-total-display'>
          <CartTotal />
          <div className='cart-checkout'>
            <button onClick={() => navigate('/place-order')} className='cart-checkout-btn'>PROCEED TO CHECKOUT</button>
          </div>
        </div>
      </div>

      
    </div>
  )
}

export default Cart
