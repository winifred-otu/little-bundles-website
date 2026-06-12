import React, { useContext, useEffect, useState } from 'react'
import './Collections.scss'
import { ShopContext } from '../../Components/ShopContex/ShopContext'
import { FaArrowDown } from 'react-icons/fa6'
import Title from '../../Components/Title/Title';
import ProductItem from '../../Components/ProductItem/ProductItem'
import Pagination from '../../Components/Pagination/Pagination';

const Collections = () => {
  const { products, search, showSearch } = useContext(ShopContext);
  const [showFilter, setShowFilter] = useState(false);
  const [filterProducts, setFilterProducts] = useState([]);
  const [category, setCategory] = useState([])
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState('relevant');
  const [currentPage, setCurrentPage] = useState(1);
  const [postsPerPage, setPostsPerPage] = useState(8)

  const indexOfLastPage = currentPage * postsPerPage;
  const indexOfFirstPage = indexOfLastPage - postsPerPage;
  const currentPosts = filterProducts.slice(indexOfFirstPage, indexOfLastPage);
  const paginate = (page) => {
    setCurrentPage(page)
  }

  const toggleCategory = (e) => {
    if (category.includes(e.target.value)) {
      setCategory(prev => prev.filter(item => item !== e.target.value))
    } else {
      setCategory(prev => [...prev, e.target.value])
    }
  }

  const toggleSubCategory = (e) => {
    if (subCategory.includes(e.target.value)) {
      setSubCategory(prev => prev.filter(item => item !== e.target.value))
    } else {
      setSubCategory(prev => [...prev, e.target.value])
    }
  }

  const applyFilter = () => {
    let productsCopy = products.slice();
    if (category.length > 0) {
      productsCopy = productsCopy.filter(item => category.includes(item.category))
    }

    if (subCategory.length > 0) {
      productsCopy = productsCopy.filter(item => subCategory.includes(item.subcategory))
    }

    if (showSearch && search) {
      productsCopy = productsCopy.filter((item) => item.name.toLowerCase().includes(search.toLowerCase()))
    }
    setFilterProducts(productsCopy)
  }

  const sortProduct = () => {
    let fpCopy = filterProducts.slice();
    switch (sortType) {
      case 'low-high':
        setFilterProducts(fpCopy.sort((a, b) => (a.price - b.price)));
        break;

      case 'high-low':
        setFilterProducts(fpCopy.sort((a, b) => (b.price - a.price)));
        break;

      default:
        applyFilter();
        break;
    }
  }
  // useEffect(() => {
  //   setFilterProducts(products)
  // }, [])

  useEffect(() => {
    applyFilter();
  }, [category, subCategory, search, showSearch])

  useEffect(() => {
    sortProduct();
  }, [sortType])
  return (
    <div className='collections-container'>
      <div className='collections'>
        {/* filter options */}
        <div className='filter-options'>
          <p className='filter-options-title' onClick={() => setShowFilter(!showFilter)}>
            FILTERS
            <FaArrowDown className={`filter-arrow ${showFilter ? 'rotate-90' : ''}`} size={12} style={{ height: '10px' }} />
          </p>
          {/* gender fliter */}
          <div className={`${!showFilter ? "filter-options-gender" : 'hidden-gender'}`}>
            <p className='gender-title'>GENDER</p>
            <div className='gender-options'>
              <p className='boy-gender'>
                <input type="checkbox" value={'Boys'} onChange={toggleCategory} />
                Boys
              </p>
              <p className='girl-gender'>
                <input type="checkbox" value={'Girls'} onChange={toggleCategory} />
                Girls
              </p>
              <p className='unisex-gender'>
                <input type="checkbox" value={'Unisex'} onChange={toggleCategory} />
                Unisex
              </p>
            </div>
          </div>
          {/* category fliter */}
          <div className={`${!showFilter ? "filter-options-category" : 'hidden-category'}`}>
            <p className='category-title'>CATEGORIES</p>
            <div className='category-options'>
              <p className='baby-clothes-category'>
                <input type="checkbox" value={'Baby Clothes'} onChange={toggleSubCategory} />
                Baby Clothes
              </p>
              <p className='baby-bibs-category'>
                <input type="checkbox" value={'Baby Bibs'} onChange={toggleSubCategory} />
                Baby Bibs
              </p>
              <p className='baby-shoes-category'>
                <input type="checkbox" value={'Baby Shoes'} onChange={toggleSubCategory} />
                Baby Shoes
              </p>
              <p className='baby-socks-category'>
                <input type="checkbox" value={'Baby Socks'} onChange={toggleSubCategory} />
                Baby Socks
              </p>
              <p className='baby-socks-category'>
                <input type="checkbox" value={'Baby Toys'} onChange={toggleSubCategory} />
                Baby Toys
              </p>
            </div>
          </div>
        </div>

        {/* Right side */}
        <div className='all-collections'>
          <div className='collections-section'>
            <div className='collections-title'>
              <Title text1={'OUR'} text2={'COLLECTIONS'} />
            </div>
            {/* product sort */}
            <select onChange={(e) => setSortType(e.target.value)} className='sort-product' id='sort-product' name='sort-product'>
              <option value="relevant">Sort by: Relevant</option>
              <option value="low-high">Sort by: Low to High</option>
              <option value="high-low">Sort by: High to Low</option>
            </select>
          </div>
          {/* Map products */}
          <div className='display-product'>
            {filterProducts.map((item, index) => (
              <ProductItem key={index} id={item._id} name={item.name} image={item.image} price={item.price} />
            ))}
          </div>
          {/* map products for small screens */}
          <div className='display-product-paginate'>
            {currentPosts.map((item, index) => (
              <ProductItem key={index} id={item._id} name={item.name} image={item.image} price={item.price} />
            ))}

          </div>
        </div>
      </div>
      <nav className='collections-page-nav'>
        <Pagination postsPerPage={postsPerPage} totalPosts={filterProducts.length} paginate={paginate} />
      </nav>
    </div>
  )
}

export default Collections
