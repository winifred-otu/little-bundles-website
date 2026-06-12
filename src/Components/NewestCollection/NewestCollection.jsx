import React, { useEffect, useState } from 'react'
import './NewestCollection.scss'
import { useContext } from 'react'
import { ShopContext } from '../ShopContex/ShopContext';
import Title from '../Title/Title';
import ProductItem from '../ProductItem/ProductItem';

const NewestCollection = () => {
    const {products } = useContext(ShopContext);
    const [newestProducts, setNewestProducts] = useState([]);
  
    useEffect(() => {
        setNewestProducts(products.slice(0,10))
    },[])

  return (
    <div className='newest-collection'>
        <div className='newest-collection-title'>
            <Title text1={'NEWEST'} text2={' COLLECTIONS'}/>
            <p className='newest-collection-title-summary'>We have some new collections that you would love. 
                Also introducing new product to our collections
            </p>
        </div>
        {/* Rendering products */}
        <div className='newest-collection-product'>
            {newestProducts.map((item,index) => (
                <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price} />
            ))}
        </div>
    </div>
  )
}

export default NewestCollection
