import React, { useContext } from 'react'
import './LovedProductItem.scss';
import { ShopContext } from '../ShopContex/ShopContext'
import { Link } from 'react-router-dom';

const LovedProductItem = ({ image, name, subcategory }) => {
  return (
    <Link to={'/collections'} className='loved-product-item'>
      <div className='loved-product-item-image-container'>
        <img src={image[0]} alt={name} className='loved-product-item-img' />
      </div>
      <p className='loved-product-item-subcategory'>{subcategory}</p>

    </Link>
  )
}

export default LovedProductItem
