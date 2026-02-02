import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { theatreAPI } from '../services/api';

const Theatres = () => {
  const [theatres, setTheatres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTheatres = async () => {
      try {
        setLoading(true);
        const response = await theatreAPI.getTheatres();
        setTheatres(response.data);
        setError(null);
      } catch (error) {
        console.error('Error fetching theatres:', error);
        setError('Failed to load theatres. Please make sure the backend server is running.');
      } finally {
        setLoading(false);
      }
    };

    fetchTheatres();
  }, []);

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <div className="text-center bg-white/10 backdrop-blur-xl rounded-3xl p-12 border border-white/20">
          <div className="text-6xl mb-4"></div>
          <h2 className="text-3xl font-bold text-white mb-4">Connection Error</h2>
          <p className="text-gray-300 mb-6">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="bg-gradient-to-r from-yellow-400 to-red-500 text-white px-8 py-3 rounded-xl font-semibold"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-yellow-400 mx-auto mb-4"></div>
          <p className="text-white text-xl font-semibold">Loading Theatres...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-red-500 mb-4">
            🏛️ Our Theatres
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-yellow-400 to-red-500 mx-auto rounded-full mb-6"></div>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Experience movies in our premium theatres with state-of-the-art technology and luxury amenities
          </p>
        </div>

        {/* Theatres Grid */}
        {theatres.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {theatres.map((theatre, index) => (
              <div 
                key={theatre.id} 
                className="bg-white/10 backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl border border-white/20 hover:border-yellow-400/50 transform hover:scale-105 hover:-translate-y-2 transition-all duration-500"
                style={{animationDelay: `${index * 0.2}s`}}
              >
                {/* Theatre Header */}
                <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold text-white">{theatre.name}</h3>
                    <div className="bg-white/20 backdrop-blur-lg rounded-full p-3">
                      <span className="text-2xl"></span>
                    </div>
                  </div>
                  <div className="space-y-2 text-gray-200">
                    <div className="flex items-center space-x-2">
                      <span className="text-yellow-400"></span>
                      <span>{theatre.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-green-400"></span>
                      <span>{theatre.phone}</span>
                    </div>
                  </div>
                </div>

                {/* Theatre Details */}
                <div className="p-6">
                  {/* Capacity Info */}
                  <div className="bg-white/10 rounded-2xl p-4 mb-6 border border-white/20">
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-green-400">{theatre.totalSeats}</div>
                        <div className="text-gray-300 text-sm">Total Seats</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-yellow-400">{theatre.seatLayout.rows}</div>
                        <div className="text-gray-300 text-sm">Rows</div>
                      </div>
                    </div>
                  </div>

                  {/* Facilities */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-white mb-3"> Facilities</h4>
                    <div className="flex flex-wrap gap-2">
                      {theatre.facilities.map((facility, facilityIndex) => (
                        <span 
                          key={facilityIndex}
                          className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-300 px-3 py-1 rounded-full text-sm border border-blue-400/30"
                        >
                          {facility}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Seating Layout */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-white mb-3">🪑 Seating Layout</h4>
                    <div className="bg-white/10 rounded-xl p-4 border border-white/20">
                      <div className="grid grid-cols-2 gap-4 text-sm text-gray-300">
                        <div>
                          <span className="font-semibold">Seats per row:</span>
                          <span className="ml-2">{theatre.seatLayout.seatsPerRow}</span>
                        </div>
                        <div>
                          <span className="font-semibold">Premium rows:</span>
                          <span className="ml-2">{theatre.seatLayout.premiumRows.join(', ')}</span>
                        </div>
                      </div>
                      <div className="mt-3 pt-3 border-t border-white/20">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-300">Premium upgrade:</span>
                          <span className="text-yellow-400 font-bold">+₹{theatre.seatLayout.premiumPrice}</span>
                        </div>
                        <div className="flex justify-between items-center mt-2">
                          <span className="text-gray-300">VIP upgrade:</span>
                          <span className="text-purple-400 font-bold">+₹{theatre.seatLayout.vipPrice}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-3">
                    <Link 
                      to={`/theatre/${theatre.id}`}
                      className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 px-6 rounded-2xl font-bold hover:from-blue-600 hover:to-purple-600 transform hover:scale-105 transition-all duration-300 shadow-xl block text-center"
                    >
                       View Details
                    </Link>
                    <Link
                      to={`/showtimes/${theatre.id}`}
                      className="w-full bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 text-white py-3 px-6 rounded-2xl font-bold hover:from-yellow-500 hover:via-red-600 hover:to-pink-600 transform hover:scale-105 transition-all duration-300 shadow-xl block text-center"
                    >
                      View Showtimes
                    </Link>
                  </div>
                </div>

                {/* Glow Effect */}
                <div className="absolute inset-0 rounded-3xl opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute inset-0 rounded-3xl shadow-2xl shadow-yellow-400/20"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4"></div>
            <h3 className="text-2xl font-bold text-white mb-4">No Theatres Found</h3>
            <p className="text-gray-300">No theatres are currently available. Please check back later.</p>
          </div>
        )}

        {/* Features Section */}
        <div className="mt-20 bg-black/30 backdrop-blur-lg rounded-3xl p-12 border border-white/20">
          <h3 className="text-3xl font-bold text-white text-center mb-12">Why Choose Our Theatres?</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl"></span>
              </div>
              <h4 className="text-lg font-bold text-white mb-2">4K Projection</h4>
              <p className="text-gray-300 text-sm">Crystal clear picture quality</p>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-br from-blue-500 to-cyan-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl"></span>
              </div>
              <h4 className="text-lg font-bold text-white mb-2">Dolby Atmos</h4>
              <p className="text-gray-300 text-sm">Immersive surround sound</p>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-br from-green-500 to-teal-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl"></span>
              </div>
              <h4 className="text-lg font-bold text-white mb-2">Luxury Seating</h4>
              <p className="text-gray-300 text-sm">Recliner seats with extra comfort</p>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-br from-yellow-500 to-orange-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl"></span>
              </div>
              <h4 className="text-lg font-bold text-white mb-2">Gourmet Snacks</h4>
              <p className="text-gray-300 text-sm">Premium food and beverages</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Theatres;