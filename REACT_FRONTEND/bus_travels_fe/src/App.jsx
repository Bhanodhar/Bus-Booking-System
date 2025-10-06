import React, { useState } from 'react'
import {Routes, Route} from 'react-router-dom'
// import RegisterForm from './Components/RegisterForm'
// import LoginForm from './Components/LoginForm'
// import BusList from './Components/BusList'
// import BusSeats from './Components/BusSeats'
// import UserBookings from './Components/UserBookings'
import Wrapper from './DeepComponents/Wrapper'

import HomePage from './DeepComponents/HomePage'
import LoginForm from './DeepComponents/LoginForm'
import RegisterForm from './DeepComponents/RegisterForm'
import BusList from './DeepComponents/BusList'
import BusSeats from './DeepComponents/BusSeats'
import UserBookings from './DeepComponents/UserBookings'


const App = () => {

  const [token,setToken] = useState(localStorage.getItem('token'))
  const [userId,setUserId] = useState(localStorage.getItem('userId'))

  const handleLogin = (token, userId) =>{
    localStorage.setItem('token', token)
    localStorage.setItem('userId', userId)
  }

  const handleLogout = ()=>{
    localStorage.removeItem('token')
    localStorage.removeItem('userId')
  }

  return (
    <div>
    {/* <Wrapper handleLogout = {handleLogout} token={token}>
      <Routes>
        <Route path='/' element={<BusList />} />
        <Route path='/register' element={<RegisterForm />} />
        <Route path='/login' element={<LoginForm  OnLogin={handleLogin} />} />
        <Route path='/login' element={<LoginForm  OnLogin={handleLogin} />} />
        <Route path='/bus/:busId' element={<BusSeats token={token} />} />
        <Route path='/my-bookings' element={<UserBookings token={token} userId={userId} />} />
      </Routes>
    </Wrapper> */}


    <Wrapper handleLogout = {handleLogout} token={token}>
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/buses' element={<BusList />} />
        <Route path='/register' element={<RegisterForm />} />
        <Route path='/login' element={<LoginForm  OnLogin={handleLogin} />} />
        <Route path='/bus/:busId' element={<BusSeats token={token} />} />
        <Route path='/my-bookings' element={<UserBookings token={token} userId={userId} />} />
      </Routes>
    </Wrapper>

    </div>
  )
}

export default App
