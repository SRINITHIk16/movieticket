import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { theatreAPI } from '../services/api';

const TheatreDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [theatre, setTheatre] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTheatre = async () => {
      try {
        setLoading(true);
        const response = await theatreAPI.getTheatre(id);
        setTheatre(response.data);
        setError(null);
      } catch (error) {
        console.error('Error fetching theatre:', error);
        setError('Failed to load theatre details.');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchTheatre();
    }
  }, [id]);

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <div className="text-center bg-white/10 backdrop-blur-xl rounded-3xl p-12 border border-white/20">
          <div className="text-6xl mb-4"></div>
          <h2 className="text-3xl font-bold text-white mb-4">Error Loading Theatre</h2>
          <p className="text-gray-300 mb-6">{error}</p>
          <button 
            onClick={() => navigate('/theatres')}
            className="bg-gradient-to-r from-yellow-400 to-red-500 text-white px-8 py-3 rounded-xl font-semibold"
          >
            Back to Theatres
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
          <p className="text-white text-xl font-semibold">Loading Theatre Details...</p>
        </div>
      </div>
    );
  }

  if (!theatre) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <div className="text-center bg-white/10 backdrop-blur-xl rounded-3xl p-12 border border-white/20">
          <div className="text-6xl mb-4"></div>
          <h2 className="text-3xl font-bold text-white mb-4">Theatre Not Found</h2>
          <button 
            onClick={() => navigate('/theatres')}
            className="bg-gradient-to-r from-yellow-400 to-red-500 text-white px-8 py-3 rounded-xl font-semibold"
          >
            Back to Theatres
          </button>
        </div>
      </div>
    );
  }

  const generateSeatLayout = () => {
    const { rows, seatsPerRow, premiumRows, vipRows } = theatre.seatLayout;
    const layout = [];
    
    for (let row = 1; row <= rows; row++) {
      const rowLetter = String.fromCharCode(64 + row);
      const rowSeats = [];
      
      for (let seat = 1; seat <= seatsPerRow; seat++) {
        const isVip = vipRows.includes(row);
        const isPremium = premiumRows.includes(row);
        
        rowSeats.push({
          id: `${rowLetter}${seat}`,
          isVip,
          isPremium
        });
      }
      layout.push({ row: rowLetter, seats: rowSeats });
    }
    
    return layout;
  };

  const seatLayout = generateSeatLayout();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-red-500 mb-4">
            {theatre.name}
          </h1>
          <p className="text-xl text-gray-300">{theatre.location}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Theatre Information */}
          <div className="lg:col-span-1 space-y-6">
            {/* Basic Info */}
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-4"> Theatre Information</h3>
              <div className="space-y-3 text-gray-300">
                <div className="flex items-start space-x-3">
                  <span className="text-blue-400">🏢</span>
                  <div>
                    <div className="font-semibold text-white">Address</div>
                    <div>{theatre.address}</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-green-400"></span>
                  <div>
                    <div className="font-semibold text-white">Phone</div>
                    <div>{theatre.phone}</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-purple-400"></span>
                  <div>
                    <div className="font-semibold text-white">Total Seats</div>
                    <div>{theatre.totalSeats} seats</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Facilities */}
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-4">Facilities</h3>
              <div className="grid grid-cols-1 gap-3">
                {theatre.facilities.map((facility, index) => (
                  <div key={index} className="bg-white/10 rounded-lg p-3 border border-white/20">
                    <span className="text-blue-300 font-medium">{facility}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Pricing */}
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-4"> Seat Pricing</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-gray-600/30 rounded-lg">
                  <span className="text-gray-300">Regular Seats</span>
                  <span className="text-white font-bold">Base Price</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-yellow-500/20 rounded-lg">
                  <span className="text-yellow-300">Premium Seats</span>
                  <span className="text-yellow-400 font-bold">+₹{theatre.seatLayout.premiumPrice}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-purple-500/20 rounded-lg">
                  <span className="text-purple-300">VIP Seats</span>
                  <span className="text-purple-400 font-bold">+₹{theatre.seatLayout.vipPrice}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Seat Layout */}
          <div className="lg:col-span-2">
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-6">Seating Layout</h3>
              
              {/* Screen */}
              <div className="bg-gradient-to-r from-gray-600 to-gray-800 text-white text-center py-4 rounded-lg mb-8 shadow-lg">
                <div className="text-lg font-bold"> SCREEN</div>
                <div className="text-sm opacity-75">All eyes this way please!</div>
              </div>
              
              {/* Seat Map */}
              <div className="space-y-3 mb-8">
                {seatLayout.map((row, rowIndex) => (
                  <div key={rowIndex} className="flex justify-center items-center space-x-2">
                    <span className="text-white font-bold w-8 text-center">{row.row}</span>
                    <div className="flex space-x-1">
                      {row.seats.map((seat) => (
                        <div
                          key={seat.id}
                          className={`w-8 h-8 rounded-lg text-xs font-bold flex items-center justify-center ${
                            seat.isVip
                              ? 'bg-purple-500/40 text-purple-200 border-2 border-purple-400 relative'
                              : seat.isPremium
                              ? 'bg-yellow-500/40 text-yellow-200 border-2 border-yellow-400'
                              : 'bg-gray-600 text-white'
                          }`}
                        >
                          {seat.id.slice(-1)}
                          {seat.isVip && <span className="absolute -top-1 -right-1 text-purple-300 text-xs">V</span>}
                        </div>
                      ))}
                    </div>
                    <span className="text-white font-bold w-8 text-center">{row.row}</span>
                  </div>
                ))}
              </div>
              
              {/* Legend */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-gray-600 rounded-lg"></div>
                  <span className="text-gray-300">Regular Seats</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-yellow-500/40 border-2 border-yellow-400 rounded-lg"></div>
                  <span className="text-gray-300">Premium Seats (+₹{theatre.seatLayout.premiumPrice})</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-purple-500/40 border-2 border-purple-400 rounded-lg relative">
                    <span className="absolute -top-1 -right-1 text-purple-300 text-xs"></span>
                  </div>
                  <span className="text-gray-300">VIP Seats (+₹{theatre.seatLayout.vipPrice})</span>
                </div>
              </div>

              {/* Seating Stats */}
              <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white/10 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-white">{theatre.seatLayout.rows}</div>
                  <div className="text-gray-300 text-sm">Total Rows</div>
                </div>
                <div className="bg-white/10 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-white">{theatre.seatLayout.seatsPerRow}</div>
                  <div className="text-gray-300 text-sm">Seats per Row</div>
                </div>
                <div className="bg-white/10 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-yellow-400">{theatre.seatLayout.premiumRows.length}</div>
                  <div className="text-gray-300 text-sm">Premium Rows</div>
                </div>
                <div className="bg-white/10 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-purple-400">{theatre.seatLayout.vipRows.length}</div>
                  <div className="text-gray-300 text-sm">VIP Rows</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="text-center mt-12">
          <button 
            onClick={() => navigate('/')}
            className="bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 text-white px-12 py-4 rounded-2xl font-bold text-xl hover:from-yellow-500 hover:via-red-600 hover:to-pink-600 transform hover:scale-105 transition-all duration-300 shadow-2xl"
          >
             Browse Movies
          </button>
        </div>
      </div>
    </div>
  );
};

export default TheatreDetails;