import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../ShopContex/ShopContext'
import { FaSearch } from 'react-icons/fa';
import { FaWindowClose } from 'react-icons/fa';
import './SearchBar.scss'
import { useLocation } from 'react-router-dom';
const SearchBar = () => {
    const { search, setSearch, showSearch, setShowSearch } = useContext(ShopContext);
    const [visible, setVisible] = useState(false);
    const location = useLocation();
    
    useEffect(()=> {
        if(location.pathname.includes('collections')){
            setVisible(true);
        } else{
            setVisible(false)
        }
    }, [location])
    
    return showSearch && visible ? (
        <div className='search-bar'>
            <div className='search-bar-container'>
                <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder='Search' className='search-box' />
                <FaSearch className='search-bar-icon' />
            </div>
            <FaWindowClose onClick={() =>setShowSearch(false)} className='close-search-bar'/>
        </div>
    ) : null
}

export default SearchBar
