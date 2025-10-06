import React from 'react'
import { Link } from 'react-router-dom'

const HomePage = () => {
 const busImage = "https://images.unsplash.com/photo-1506929562872-bb421503ef21?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80"
  
  return (
    <div className="relative h-screen">
      {/* Hero image with overlay */}
      <div className="absolute inset-0">
        <img 
          src={busImage} 
          alt="Bus traveling on road" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
          Book Your Journey With Ease
        </h1>
        <p className="text-xl text-white mb-8 max-w-2xl">
          Travel comfortably to your destination with our premium bus services. 
          Book your seat now and enjoy the ride!
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <Link 
            to="/login" 
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg transition duration-300"
          >
            Login
          </Link>
          <Link 
            to="/register" 
            className="bg-white hover:bg-gray-100 text-indigo-600 font-bold py-3 px-6 rounded-lg transition duration-300"
          >
            Register
          </Link>
        </div>
      </div>
    </div>
  )
}

export default HomePage