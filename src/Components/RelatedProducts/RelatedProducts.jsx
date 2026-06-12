import React, { useContext, useEffect, useState } from 'react';
import './RelatedProducts.scss'
import { ShopContext } from '../ShopContex/ShopContext';
import Title from '../Title/Title';
import ProductItem from '../ProductItem/ProductItem'

const RelatedProducts = ({category, subCategory}) => {
    const {products} = useContext(ShopContext);
    const [related, setRelated] = useState([]);

    useEffect(() => {
        if(products.length > 0){
            let productsCopy = products.slice();
            productsCopy = productsCopy.filter((item) => category === item.category);
            productsCopy = productsCopy.filter((item) => subCategory === item.subcategory);

            // console.log(productsCopy.slice(0,5))
            setRelated(productsCopy.slice(0,5))
        }
    },[products])
  return (
    <div className='related-products'>
        <div className='related-products-title'>
            <Title text1={'RELATED'} text2={'PRODUCTS'}/>
        </div>
        <div className='related-products-display'>
            {related.map((item, index) => (
                <ProductItem key={index} id={item._id} name={item.name} price={item.price} image={item.image} />
            ))}
        </div>
    </div>
  )
}

export default RelatedProducts
