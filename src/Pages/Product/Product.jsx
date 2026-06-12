import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ShopContext } from '../../Components/ShopContex/ShopContext'
import './Product.scss';
import { FaStar } from 'react-icons/fa6';
import { FaStarHalf } from 'react-icons/fa6';
import RelatedProducts from '../../Components/RelatedProducts/RelatedProducts';

const Product = () => {
  const { productId } = useParams()
  const { products, currency, addToCart } = useContext(ShopContext);
  const [productData, setProductData] = useState(false);
  const [image, setImage] = useState('');
  const [size, setSize] = useState('');

  const fetchProductData = async () => {
    products.map((item) => {
      if (item._id === productId) {
        setProductData(item)
        setImage(item.image[0])
        console.log(item)
        return null;
      }
    })
  }

  useEffect(() => {
    fetchProductData();
  }, [productId, products])

  return productData ? (
    <div className='product'>
      {/* product data */}
      <div className='product-data'>

        {/* product images */}
        <div className='product-image'>
          <div className='product-side-images'>
            {
              productData.image.map((item, index) => (
                <img src={item} key={index} onClick={() => setImage(item)} className='product-item-image' />
              ))
            }
          </div>
          <div className='product-item-image-display'>
            <img src={image} alt={productData.name} className='product-image-display' />
          </div>
        </div>

        {/* product info */}
        <div className='product-info'>
          <h1 className='product-name'>{productData.name}</h1>
          <div className='product-description'>
            <FaStar style={{ color: 'orange' }} />
            <FaStar style={{ color: 'orange' }} />
            {/* <FaStar style={{color:'orange', opacity:0.5}}/> */}
            <FaStar style={{ color: 'orange' }} />
            <FaStar style={{ color: 'orange' }} />
            <FaStarHalf style={{ color: 'orange' }} />
            <p className='product-rating-number'>(134)</p>
          </div>
          <p className='product-price'>{currency}{productData.price}</p>
          <p className='product-desc'>{productData.description}</p>
          <div className='product-size-container'>
            <p className='product-size-title'>Select Size</p>
            <div className='product-size'>
              {productData.sizes.map((item, index) => (
                <button key={index} onClick={() => setSize(item)} className={`${item === size ? 'size-button-active' : 'size-button'}`}>{item}</button>
              ))}
            </div>
          </div>
          <button onClick={() =>addToCart(productData._id, size)} className='add-product-to-cart'>ADD TO CART</button>
          <hr />
          <div className='product-policy'>
            <p>100% Original product.</p>
            <p>Cash on delivery is available on this product.</p>
            <p>Easy return and exchange policy within 7 days</p>
          </div>
        </div>
      </div>

      {/* description & review section */}
      <div className='product-feedback'>
        <div className='product-feedback-container'>
          <b className='product-feedback-description'>Description</b>
          <p className='product-feedback-review'>Reviews (134)</p>
        </div>
        <div className='product-feedback-display'>
          <p>Little Bundles is an online retail shop that deals with baby oufits. We are a thriving e-commerce business 
            and pride ourselves in selling quality baby outfits. Don't forget to subscribe to our newsletter they are 
            packed with exiting information.
          </p>
          <p>We are a thriving e-commerce business and pride ourselves in selling quality baby outfits. 
            Don't forget to subscribe to our newsletter they are packed with exiting information.
          </p>
        </div>
      </div>

      {/* display related products */}
      <RelatedProducts category={productData.category} subCategory={productData.subcategory}/>
    </div>
  ) : <div className='product-null'></div>
}

export default Product
