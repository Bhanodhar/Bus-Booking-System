import React from 'react'
import { Link } from 'react-router-dom'

const Wrapper = ({ token, handleLogout, children }) => {
    const logout = () => {
        handleLogout()
    }

    return (
        <div className="min-h-screen bg-gray-100">
            <nav className="bg-white shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center space-x-4">
                            <Link to="/" className="text-xl font-bold text-#10b981-600">BusTravels</Link>
                            <Link 
                                to="/buses" 
                                className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-indigo-600"
                            >
                                Browse Buses
                            </Link>
                        </div>
                        <div className="flex items-center space-x-4">
                            {token ? (
                                <>
                                    <Link 
                                        to="/my-bookings" 
                                        className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-indigo-600"
                                    >
                                        My Bookings
                                    </Link>
                                    <button 
                                        onClick={logout}
                                        className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-indigo-600"
                                    >
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link 
                                        to="/login" 
                                        className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-indigo-600"
                                    >
                                        Login
                                    </Link>
                                    <Link 
                                        to="/register" 
                                        className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-indigo-600"
                                    >
                                        Register
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </nav>
            
            <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                {children}
            </main>
        </div>
    )
}

export default Wrapper