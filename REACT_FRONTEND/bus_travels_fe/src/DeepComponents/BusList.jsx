import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const BusList = () => {
    const [buses, setBuses] = useState([])
    const [filteredBuses, setFilteredBuses] = useState([])
    const [loading, setLoading] = useState(true)
    const [filters, setFilters] = useState({
        origin: '',
        destination: ''
    })
    const navigate = useNavigate()

    useEffect(() => {
        const fetchBuses = async () => {
            try {
                const response = await axios.get("http://127.0.0.1:8000/api/buses/")
                setBuses(response.data)
                setFilteredBuses(response.data)
                setLoading(false)
            } catch (error) {
                console.log('error in fetching buses', error)
                setLoading(false)
            }
        }
        fetchBuses()
    }, [])

    useEffect(() => {
        // Apply filters whenever they change
        const filtered = buses.filter(bus => {
            const originMatch = filters.origin ? 
                bus.origin.toLowerCase().includes(filters.origin.toLowerCase()) : true
            const destinationMatch = filters.destination ? 
                bus.destination.toLowerCase().includes(filters.destination.toLowerCase()) : true
            return originMatch && destinationMatch
        })
        setFilteredBuses(filtered)
    }, [filters, buses])

    const handleViewSeats = (id) => {
        navigate(`/bus/${id}`)
    }

    const handleFilterChange = (e) => {
        const { name, value } = e.target
        setFilters(prev => ({
            ...prev,
            [name]: value
        }))
    }

    if (loading) {
        return (
            <div className="container mx-auto px-4 py-8 text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500 mx-auto"></div>
                <p className="mt-4 text-gray-600">Loading buses...</p>
            </div>
        )
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-8">Available Buses</h1>
            
            {/* Filter Section */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-8">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Filter Buses</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="origin" className="block text-sm font-medium text-gray-700 mb-1">
                            From
                        </label>
                        <input
                            type="text"
                            id="origin"
                            name="origin"
                            placeholder="Enter origin city"
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            value={filters.origin}
                            onChange={handleFilterChange}
                        />
                    </div>
                    <div>
                        <label htmlFor="destination" className="block text-sm font-medium text-gray-700 mb-1">
                            To
                        </label>
                        <input
                            type="text"
                            id="destination"
                            name="destination"
                            placeholder="Enter destination city"
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            value={filters.destination}
                            onChange={handleFilterChange}
                        />
                    </div>
                </div>
            </div>

            {/* Results count */}
            <div className="mb-4">
                <p className="text-gray-600">
                    Showing {filteredBuses.length} {filteredBuses.length === 1 ? 'bus' : 'buses'}
                </p>
            </div>

            {/* Buses Grid */}
            {filteredBuses.length === 0 ? (
                <div className="bg-white rounded-lg shadow-md p-8 text-center">
                    <p className="text-gray-600">No buses found matching your criteria.</p>
                    <button 
                        onClick={() => setFilters({ origin: '', destination: '' })}
                        className="mt-4 text-indigo-600 hover:text-indigo-800 font-medium"
                    >
                        Clear filters
                    </button>
                </div>
            ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {filteredBuses.map((item) => (
                        <div key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                            <div className="p-6">
                                <h2 className="text-xl font-semibold text-gray-800 mb-2">{item.bus_name}</h2>
                                <p className="text-gray-600 mb-1"><span className="font-medium">Bus No:</span> {item.number}</p>
                                <div className="flex justify-between my-3">
                                    <div>
                                        <p className="text-sm font-medium text-gray-500">From</p>
                                        <p className="text-gray-700">{item.origin}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-500">To</p>
                                        <p className="text-gray-700">{item.destination}</p>
                                    </div>
                                </div>
                                <div className="flex justify-between mt-4">
                                    <div>
                                        <p className="text-sm font-medium text-gray-500">Departure</p>
                                        <p className="text-gray-700">{item.start_time}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-500">Arrival</p>
                                        <p className="text-gray-700">{item.reach_time}</p>
                                    </div>
                                </div>
                                <button 
                                    onClick={() => handleViewSeats(item.id)}
                                    className="mt-4 w-full bg-orange-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-md transition-colors duration-300"
                                >
                                    View Seats & Book
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default BusList