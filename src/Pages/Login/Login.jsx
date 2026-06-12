import React, { useState } from 'react'
import './Login.scss';


const Login = () => {
  const [currentState, setCurrentState] = useState('Sign Up');
  const onSubmitHandler = async (e) => {
    e.preventDefault();
  }
  return (
    <form className='login' onSubmit={onSubmitHandler}>
      <div className='login-container'>
        <p className=''>{currentState}</p>
      </div>
      {currentState === 'Login' ? '' : <input type="text" placeholder='Name' required/>}
      <input type="text" placeholder='Email' required/>
      <input type="text" placeholder='Password' required/>
      <div className='forgot-password'>
        <p>Forgot your password?</p>
        {
        currentState === 'Login' ? 
        <p onClick={() =>setCurrentState('Sign Up')}>Create account</p> :
        <p onClick={() => setCurrentState('Login')}>Login here</p>
        }
      </div>
      <button>{currentState === 'Login' ? 'Login' : 'Sign up'}</button>
    </form>
  )
}

export default Login
