import { useState, useEffect } from 'react';
import { bookingAPI } from '../services/api';

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await bookingAPI.getBookings();
        setBookings(response.data);
      } catch (error) {
        console.error('Error fetching bookings:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-center mb-8">My Bookings</h1>
        
        {bookings.length === 0 ? (
          <div className="text-center py-12">
            <div className="card max-w-md mx-auto p-8">
              <div className="text-6xl mb-4"></div>
              <h3 className="text-xl font-bold mb-4">No Bookings Yet</h3>
              <p className="text-gray-400 mb-6">Start by booking your favorite movies!</p>
              <a href="/" className="btn-primary">
                Browse Movies
              </a>
            </div>
          </div>
        ) : (
          <div className="grid gap-6">
            {bookings.map(booking => (
              <div key={booking.id} className="card p-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div className="mb-4 md:mb-0">
                    <h3 className="text-xl font-bold mb-2">{booking.movieTitle}</h3>
                    <div className="space-y-1 text-gray-400">
                      <p>Name: {booking.customerName}</p>
                      <p>Email: {booking.email}</p>
                      <p>Seats: {booking.seats}</p>
                      <p>Date: {new Date(booking.bookingDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-green-400 mb-2">
                      ₹{booking.totalPrice}
                    </div>
                    <div className="bg-green-600 text-white px-3 py-1 rounded-full text-sm">
                      Confirmed
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Bookings;