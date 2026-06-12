import React from 'react';
import "./Title.scss";

const Title = ({text1, text2, text3}) => {
  return (
    <div className='title'>
        <p className='text1'>{text1}<span className='text2'>{text2}</span></p>
    </div>
  )
}

export default Title
