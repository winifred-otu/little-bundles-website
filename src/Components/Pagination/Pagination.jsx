import React, { useState } from 'react'
import './Pagination.scss';


const Pagination = ({postsPerPage, totalPosts, paginate}) => {
    const [active, setActive] = useState(false);
    const pageNumbers = [];
    for(let i = 1; i <= Math.ceil(totalPosts / postsPerPage); i++){
        pageNumbers.push(i);
    }
  return (
    <nav className='pagination'>
        <ul>
            {pageNumbers.map((page, index) => (
                <li key={index} onClick={() => (paginate(page), setActive(index))} className={`${active === index ? "active" : 'page'}`}>{page}</li>
            ))}
        </ul>
    </nav>
  )
}

export default Pagination
