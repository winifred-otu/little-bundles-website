 import React from 'react'
import './MostLovedCategories.scss'
import Title from '../Title/Title';
import { useContext } from 'react';
import { ShopContext } from '../ShopContex/ShopContext';
import { useState } from 'react';
import { useEffect } from 'react';
import LovedProductItem from '../LovedProductItem/LovedProductItem';

const MostLovedCategories = () => {
  const { products } = useContext(ShopContext)
  const [mostLoved, setMostLoved] = useState([])

  useEffect(() => {
    const mostLovedProducts = products.filter((item) => item.most_loved);
    setMostLoved(mostLovedProducts.slice(0, 4))
  }, [])
  return (
    <div className='most-loved-categories'>
      <div className='most-loved-categories-text'>
        <Title text1={'MOST'} text2={' LOVED CATEGORIES'} />
        <p className='most-loved-categories-subnote'>Our customers love this categories more. </p>
      </div>

      <div className='most-loved-categories-products'>
        {mostLoved.map((item, index) => {
          return <LovedProductItem key={index} id={item._id} name={item.name} subcategory={item.subcategory} image={item.image} />
        })}

      </div>
    </div>
  )
}

export default MostLovedCategories
