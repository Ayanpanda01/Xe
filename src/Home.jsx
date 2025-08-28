import React from 'react'
import { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from './loginSlice'
import logo from './logoo.jpg'
import SideBAr from './SideBAr'
import Mainn from './Mainn'
const Home = () => {
    
   


  return (
    <div className='h-screen w-screen bg-black flex  relative'>
      <SideBAr/>
      <Mainn/>

    </div>
  )
}

export default Home