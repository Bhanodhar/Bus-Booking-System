import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams, useNavigate } from 'react-router-dom'

const BusSeats = ({ token }) => {
    const [bus, setBus] = useState(null)
    const [seats, setSeats] = useState([])
    const { busId } = useParams()
    const navigate = useNavigate()

    useEffect(() => {
        const fetchBusDetails = async () => {
            try {
                const response = await axios(`http://127.0.0.1:8000/api/buses/${busId}`)
                setBus(response.data)
                setSeats(response.data.seats || [])
            } catch (error) {
                console.log('Error in fetching details', error)
            }
        }
        fetchBusDetails()
    }, [busId])

    const handleBook = async (seatId) => {
        if (!token) {
            alert("Please login for booking a seat")
            navigate('/login')
            return
        }
        try {
            const response = await axios.post(
                "http://localhost:8000/api/booking/",
                { seat: seatId },
                {
                    headers: {
                        Authorization: `Token ${token}`
                    }
                }
            )
            alert("Booking Successful")
            setSeats((prevSeats) =>
                prevSeats.map((seat) =>
                    seat.id === seatId ? { ...seat, is_booked: true } : seat
                )
            )
        } catch (error) {
            alert(error.response?.data?.error || "Booking failed")
        }
    }

    if (!bus) return <div className="text-center py-8">Loading bus details...</div>

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="bg-white rounded-lg shadow-md p-6 mb-8">
                <h1 className="text-2xl font-bold text-gray-800 mb-4">{bus.bus_name}</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div>
                        <p className="text-gray-600">Bus Number</p>
                        <p className="text-gray-800 font-medium">{bus.number}</p>
                    </div>
                    <div>
                        <p className="text-gray-600">Route</p>
                        <p className="text-gray-800 font-medium">{bus.origin} → {bus.destination}</p>
                    </div>
                    <div>
                        <p className="text-gray-600">Departure</p>
                        <p className="text-gray-800 font-medium">{bus.start_time}</p>
                    </div>
                    <div>
                        <p className="text-gray-600">Arrival</p>
                        <p className="text-gray-800 font-medium">{bus.reach_time}</p>
                    </div>
                </div>
            </div>

            <h2 className="text-xl font-semibold text-gray-800 mb-4">Available Seats</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {seats.map((seat) => (
                    <div key={seat.id} className="text-center">
                        <button
                            onClick={() => handleBook(seat.id)}
                            disabled={seat.is_booked}
                            className={`w-full py-3 px-4 rounded-md font-medium transition-colors duration-300 ${
                                seat.is_booked 
                                    ? 'bg-gray-200 text-gray-500 cursor-not-allowed' 
                                    : 'bg-green-100 text-green-800 hover:bg-green-200'
                            }`}
                        >
                            Seat {seat.seat_number}
                            {seat.is_booked && <span className="block text-xs text-red-500">Booked</span>}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default BusSeats