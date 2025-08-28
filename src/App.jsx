import{ useEffect, useState,React }  from 'react'
import Login from './Login'
import { useSelector } from 'react-redux';
import Home from './Home';
import { GoogleGenerativeAI } from '@google/generative-ai';

const App = () => {

  const isLoggedin=useSelector((state)=>state.login.isLoggedIn);
  return (
    <div>{isLoggedin ? <Home/> : <Login/>}</div>
  )
}

export default App
