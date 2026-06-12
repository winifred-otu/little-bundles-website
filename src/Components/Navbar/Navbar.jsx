import React, { useContext, useState } from 'react'
import './Navbar.scss';
import { icons } from '../../assets/assets';
import { NavLink, Link } from 'react-router-dom';
import { FaSearch, FaShoppingBag, FaUser } from 'react-icons/fa';
import { FaBarsStaggered } from 'react-icons/fa6';
import { FaArrowLeft } from 'react-icons/fa6';
import { ShopContext } from '../ShopContex/ShopContext';
// import { FaBars } from 'react-icons/fa6';


const Navbar = () => {
  const [visible, setVisible] = useState(false);
  const {setShowSearch, getCartCount} = useContext(ShopContext);
  
  return (
    <nav className='navbar'>
      <Link to={'/'}><img src={icons.little_bundles_logo1} alt="A crawling baby" className='logo' /></Link>
      <ul className='menu-center'>
        <NavLink to='/' className="navlink">
          <p>HOME</p>
          <hr />
        </NavLink>
        <NavLink to='/collections' className="navlink">
          <p>COLLECTIONS</p>
          <hr />
        </NavLink>
        <NavLink to='/about' className="navlink">
          <p>ABOUT</p>
          <hr />
        </NavLink>
        <NavLink to='/contact' className="navlink">
          <p>CONTACT</p>
          <hr />
        </NavLink>
      </ul>

      <div className='menu-right'>
        <FaSearch onClick={() => setShowSearch(true)} size={20}
        className='nav-icon' style={{color:'rgba(51, 51, 51,0.9)'}}/>
        <div className='nav-profile'>
          <Link to={'/login'}><FaUser className='nav-icon' size={20}
          style={{color:'rgba(51, 51, 51,0.9)'}}/></Link>
          <div className='nav-profile-dropdown'>
            <div className='nav-profile-dropdown-list'>
              <p>My Profile</p>
              <p>Orders</p>
              <p>Logout</p>
            </div>
          </div>
        </div>
        <Link to='/cart' className='nav-cart nav-icon'>
          <FaShoppingBag style={{color:'rgba(51, 51, 51,0.9)'}} size={20}/>
          {getCartCount() > 0 &&(
            <p>{getCartCount()}</p>
          )}
          
        </Link>
        <FaBarsStaggered onClick={() => setVisible(true)} size={20}
        className='hamburger nav-icons' style={{color:'rgba(51, 51, 51,0.9)'}}/>
        
      </div>

      {/* Sidebar menu for small screens */}
      <div className={`${visible ? 'side-bar' : 'no-side-bar'}`} >
        <div className='close-sidebar-bg'>
          <div className='close-sidebar' onClick={()=> setVisible(false)}>
            <FaArrowLeft className='nav-icon'/>
            <p>Back</p>
          </div>
          <NavLink onClick={() =>setVisible(false)} to='/' className="sidebar-navlink">HOME</NavLink>
          <NavLink onClick={() =>setVisible(false)} to='/collections' className="sidebar-navlink">COLLECTIONS</NavLink>
          <NavLink onClick={() =>setVisible(false)} to='/about' className="sidebar-navlink">ABOUT</NavLink>
          <NavLink onClick={() =>setVisible(false)} to='/contact' className="sidebar-navlink">CONTACT</NavLink>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
