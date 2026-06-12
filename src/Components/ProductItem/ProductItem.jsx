import React, { useContext } from 'react'
import './ProductItem.scss';
import { ShopContext } from '../ShopContex/ShopContext'
import { Link } from 'react-router-dom';

const ProductItem = ({ id, image, name, price }) => {
  const { currency } = useContext(ShopContext);
  return (
    <Link to={`/product/${id}`} className='product-item'>
      <div className='product-item-image-container'>
        <img src={image[0]} alt={name} className='product-item-img' />
      </div>
      <p className='product-item-name'>{name}</p>
      <p className='product-item-currency'>{currency}{price}</p>

    </Link>
  )
}

export default ProductItem
