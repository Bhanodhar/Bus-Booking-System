import axios from 'axios'
import React, { useEffect, useState } from 'react'

const UserBookings = ({ token, userId }) => {
    const [bookings, setBookings] = useState([])
    const [bookingError, setBookingError] = useState(null)

    useEffect(() => {
        const fetchBookings = async () => {
            if (!token || !userId) {
                return
            }
            try {
                const response = await axios.get(
                    `http://localhost:8000/api/user/${userId}/bookings`,
                    {
                        headers: {
                            Authorization: `Token ${token}`
                        }
                    }
                )
                setBookings(response.data)
            } catch (error) {
                console.log("fetching details failed", error)
                setBookingError(error.response?.data?.message)
            }
        }
        fetchBookings()
    }, [userId, token])

    if (!token) {
        return (
            <div className="text-center py-8">
                <p className="text-gray-600">Please login to view your bookings</p>
            </div>
        )
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">My Bookings</h1>
            
            {bookingError && (
                <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6">
                    <div className="flex">
                        <div className="text-red-500">
                            <p>{bookingError}</p>
                        </div>
                    </div>
                </div>
            )}

            {bookings.length === 0 ? (
                <div className="bg-white rounded-lg shadow-md p-6 text-center">
                    <p className="text-gray-600">You don't have any bookings yet.</p>
                </div>
            ) : (
                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                    <div className="grid grid-cols-1 divide-y">
                        {bookings.map((item, index) => (
                            <div key={index} className="p-6 hover:bg-gray-50">
                                <div className="flex flex-col md:flex-row md:justify-between md:items-center">
                                    <div className="mb-4 md:mb-0">
                                        <h3 className="text-lg font-medium text-gray-800">{item.bus}</h3>
                                        <p className="text-gray-600">Seat: {item.seat}</p>
                                    </div>
                                    <div className="text-sm text-gray-500">
                                        Booked on: {new Date(item.booking_time).toLocaleString()}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}

export default UserBookings