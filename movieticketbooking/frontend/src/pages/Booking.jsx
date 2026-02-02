import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { movieAPI, showtimeAPI, bookingAPI } from '../services/api';

const Booking = () => {
  const { movieId } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [showtimes, setShowtimes] = useState([]);
  const [selectedTheatre, setSelectedTheatre] = useState(null);
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [seatData, setSeatData] = useState(null);
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [parkingSlot, setParkingSlot] = useState('');
  const [acPreference, setAcPreference] = useState('normal');
  const [selectedSnacks, setSelectedSnacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);
  const [error, setError] = useState(null);

  const snacksMenu = [
    { id: 1, name: 'Popcorn (Large)', price: 150, emoji: '' },
    { id: 2, name: 'Nachos', price: 120, emoji: '' },
    { id: 3, name: 'Cold Drink (Large)', price: 80, emoji: '' },
    { id: 4, name: 'Samosa (2 pcs)', price: 60, emoji: '' },
    { id: 5, name: 'Sandwich', price: 100, emoji: '' },
    { id: 6, name: 'Ice Cream', price: 70, emoji: '' }
  ];

  const parkingSlots = ['A1', 'A2', 'A3', 'B1', 'B2', 'B3', 'C1', 'C2', 'C3'];

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [moviesResponse, showtimesResponse] = await Promise.all([
          movieAPI.getMovies(),
          showtimeAPI.getShowtimes(movieId)
        ]);
        
        const selectedMovie = moviesResponse.data.find(m => m.id === parseInt(movieId));
        
        setMovie(selectedMovie);
        setShowtimes(showtimesResponse.data);
        setError(null);
      } catch (error) {
        console.error('Error fetching data:', error);
        setError('Failed to load movie details. Please make sure the backend server is running.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [movieId]);

  const fetchSeatData = async (theatreId, time) => {
    try {
      const response = await showtimeAPI.getSeats(theatreId, movieId, time);
      setSeatData(response.data);
    } catch (error) {
      console.error('Error fetching seat data:', error);
    }
  };

  const handleShowtimeSelect = (showtime, time) => {
    setSelectedTheatre(showtime);
    setSelectedTime(time);
    setSelectedSeats([]);
    fetchSeatData(showtime.theatreId, time);
  };

  const generateSeatMap = () => {
    if (!seatData) return [];
    
    const { theatre, bookedSeats } = seatData;
    const { rows, seatsPerRow, premiumRows, vipRows } = theatre.seatLayout;
    const seatMap = [];
    
    for (let row = 1; row <= rows; row++) {
      const rowLetter = String.fromCharCode(64 + row);
      const rowSeats = [];
      
      for (let seat = 1; seat <= seatsPerRow; seat++) {
        const seatId = `${rowLetter}${seat}`;
        const isPremium = premiumRows.includes(row);
        const isVip = vipRows.includes(row);
        const isBooked = bookedSeats.includes(seatId);
        const isSelected = selectedSeats.includes(seatId);
        
        rowSeats.push({
          id: seatId,
          row: rowLetter,
          number: seat,
          isPremium,
          isVip,
          isBooked,
          isSelected
        });
      }
      seatMap.push(rowSeats);
    }
    
    return seatMap;
  };

  const handleSeatClick = (seatId, isBooked) => {
    if (isBooked) return;
    
    setSelectedSeats(prev => 
      prev.includes(seatId) 
        ? prev.filter(id => id !== seatId)
        : [...prev, seatId]
    );
  };

  const handleSnackChange = (snackId, quantity) => {
    setSelectedSnacks(prev => {
      const existing = prev.find(s => s.id === snackId);
      if (existing) {
        if (quantity === 0) {
          return prev.filter(s => s.id !== snackId);
        }
        return prev.map(s => s.id === snackId ? { ...s, quantity } : s);
      } else if (quantity > 0) {
        const snack = snacksMenu.find(s => s.id === snackId);
        return [...prev, { ...snack, quantity }];
      }
      return prev;
    });
  };

  const calculateTotal = () => {
    if (!movie || !seatData) return 0;
    
    const basePrice = movie.price;
    const { premiumPrice, vipPrice, premiumRows, vipRows } = seatData.theatre.seatLayout;
    
    let total = selectedSeats.reduce((total, seatId) => {
      const row = seatId.charAt(0);
      const rowNumber = row.charCodeAt(0) - 64;
      const isVip = vipRows.includes(rowNumber);
      const isPremium = premiumRows.includes(rowNumber);
      
      let seatPrice = basePrice;
      if (isVip) seatPrice += vipPrice;
      else if (isPremium) seatPrice += premiumPrice;
      
      return total + seatPrice;
    }, 0);

    if (parkingSlot) total += 100;
    if (acPreference === 'premium') total += 50 * selectedSeats.length;
    
    const snacksCost = selectedSnacks.reduce((sum, snack) => sum + (snack.price * snack.quantity), 0);
    total += snacksCost;
    
    return total;
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    
    if (!customerName || !email || !selectedTheatre || !selectedTime || selectedSeats.length === 0) {
      alert('Please fill in all fields and select seats');
      return;
    }

    setBooking(true);
    try {
      const bookingData = {
        movieId: movie.id,
        movieTitle: movie.title,
        theatreId: selectedTheatre.theatreId,
        theatreName: selectedTheatre.theatre.name,
        showtime: selectedTime,
        seats: selectedSeats.length,
        seatNumbers: selectedSeats,
        totalPrice: calculateTotal(),
        customerName,
        email
      };

      await bookingAPI.createBooking(bookingData);
      alert('Booking Successful! Enjoy your movie!');
      navigate('/bookings');
    } catch (error) {
      console.error('Error creating booking:', error);
      alert('Booking failed. Please try again.');
    } finally {
      setBooking(false);
    }
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <div className="text-center bg-white/10 backdrop-blur-xl rounded-3xl p-12 border border-white/20">
          <div className="text-6xl mb-4 text-yellow-400 font-bold">!</div>
          <h2 className="text-3xl font-bold text-white mb-4">Connection Error</h2>
          <p className="text-gray-300 mb-6">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="bg-gradient-to-r from-yellow-400 to-red-500 text-white px-8 py-3 rounded-xl font-semibold mr-4"
          >
            Retry
          </button>
          <button 
            onClick={() => navigate('/')}
            className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-8 py-3 rounded-xl font-semibold"
          >
            Back to Movies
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
          <p className="text-white text-xl font-semibold">Loading Movie Details...</p>
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <div className="text-center bg-white/10 backdrop-blur-xl rounded-3xl p-12 border border-white/20">
          <div className="text-6xl mb-4"></div>
          <h2 className="text-3xl font-bold text-white mb-4">Movie Not Found</h2>
          <button 
            onClick={() => navigate('/')}
            className="bg-gradient-to-r from-yellow-400 to-red-500 text-white px-8 py-3 rounded-xl font-semibold"
          >
            Back to Movies
          </button>
        </div>
      </div>
    );
  }

  const seatMap = generateSeatMap();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-red-500 mb-4">
             Book Your Tickets
          </h1>
          <h2 className="text-2xl text-white">{movie.title}</h2>
          <p className="text-gray-300 mt-2">{movie.description}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20 sticky top-8">
              <img 
                src={movie.image} 
                alt={movie.title} 
                className="w-full h-64 object-cover rounded-2xl mb-4"
              />
              <h3 className="text-xl font-bold text-white mb-2">{movie.title}</h3>
              <div className="space-y-2 mb-4">
                <p className="text-gray-300"> {movie.genre}</p>
                <p className="text-gray-300"> {movie.duration}</p>
                <p className="text-yellow-400"> {movie.rating}/10</p>
              </div>
              <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white p-4 rounded-xl text-center">
                <div className="text-2xl font-bold">₹{movie.price}</div>
                <div className="text-sm">Base Price</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            {showtimes.length > 0 ? (
              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20 mb-6">
                <h3 className="text-2xl font-bold text-white mb-6"> Select Theatre & Showtime</h3>
                
                <div className="space-y-6">
                  {showtimes.map((showtime) => (
                    <div key={showtime.id} className="bg-white/10 rounded-2xl p-6 border border-white/20">
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div className="lg:col-span-2">
                          <h4 className="text-xl font-bold text-white mb-2">{showtime.theatre.name}</h4>
                          <div className="space-y-2 mb-4">
                            <p className="text-gray-300">Location: {showtime.theatre.location}</p>
                            <p className="text-gray-300">Phone: {showtime.theatre.phone}</p>
                            <p className="text-gray-300">Seats: {showtime.theatre.totalSeats}</p>
                          </div>
                        </div>
                        
                        <div>
                          <h5 className="text-lg font-semibold text-white mb-3">🕐 Showtimes</h5>
                          <div className="grid grid-cols-1 gap-2">
                            {showtime.times.map((time) => (
                              <button
                                key={time}
                                onClick={() => handleShowtimeSelect(showtime, time)}
                                className={`p-3 rounded-lg font-medium transition-all duration-300 ${
                                  selectedTheatre?.id === showtime.id && selectedTime === time
                                    ? 'bg-gradient-to-r from-yellow-400 to-red-500 text-white shadow-lg'
                                    : 'bg-white/20 text-gray-300 hover:bg-white/30'
                                }`}
                              >
                                {time}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-12 border border-white/20 text-center mb-6">
                <div className="text-6xl mb-4"></div>
                <h3 className="text-2xl font-bold text-white mb-4">No Showtimes Available</h3>
                <p className="text-gray-300">No showtimes are currently available for this movie.</p>
              </div>
            )}

            {selectedTheatre && seatData && (
              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20 mb-6">
                <h3 className="text-2xl font-bold text-white mb-6"> Select Seats</h3>
                
                <div className="bg-gradient-to-r from-gray-600 to-gray-800 text-white text-center py-4 rounded-lg mb-8 shadow-lg">
                  <div className="text-lg font-bold"> SCREEN</div>
                </div>
                
                <div className="space-y-3 mb-8">
                  {seatMap.map((row, rowIndex) => (
                    <div key={rowIndex} className="flex justify-center items-center space-x-2">
                      <span className="text-white font-bold w-8 text-center">{row[0]?.row}</span>
                      <div className="flex space-x-1">
                        {row.map((seat) => (
                          <button
                            key={seat.id}
                            onClick={() => handleSeatClick(seat.id, seat.isBooked)}
                            disabled={seat.isBooked}
                            className={`w-10 h-10 rounded-lg text-xs font-bold transition-all duration-200 ${
                              seat.isBooked
                                ? 'bg-red-500 text-white cursor-not-allowed opacity-50'
                                : seat.isSelected
                                ? 'bg-green-500 text-white scale-110 shadow-lg'
                                : seat.isVip
                                ? 'bg-purple-500/40 text-purple-200 hover:bg-purple-500/60 border-2 border-purple-400'
                                : seat.isPremium
                                ? 'bg-yellow-500/40 text-yellow-200 hover:bg-yellow-500/60 border-2 border-yellow-400'
                                : 'bg-gray-600 text-white hover:bg-gray-500'
                            }`}
                          >
                            {seat.number}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {selectedSeats.length > 0 && (
              <div className="space-y-6">
                <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20">
                  <h3 className="text-2xl font-bold text-white mb-6">Customer Details</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white font-semibold mb-2">Full Name</label>
                      <input 
                        type="text" 
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                        placeholder="Enter your full name"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-white font-semibold mb-2">Email</label>
                      <input 
                        type="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                        placeholder="Enter your email"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20">
                  <h3 className="text-2xl font-bold text-white mb-6"> Additional Facilities</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white font-semibold mb-3">🅿 Parking Slot (+₹100)</label>
                      <select 
                        value={parkingSlot}
                        onChange={(e) => setParkingSlot(e.target.value)}
                        className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
                      >
                        <option value="">No Parking</option>
                        {parkingSlots.map(slot => (
                          <option key={slot} value={slot} className="bg-gray-800">Slot {slot}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-white font-semibold mb-3">AC Preference</label>
                      <select 
                        value={acPreference}
                        onChange={(e) => setAcPreference(e.target.value)}
                        className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
                      >
                        <option value="normal" className="bg-gray-800">Normal AC (Free)</option>
                        <option value="premium" className="bg-gray-800">Premium AC (+₹50/seat)</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20">
                  <h3 className="text-2xl font-bold text-white mb-6"> Snacks & Beverages</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {snacksMenu.map(snack => {
                      const selectedSnack = selectedSnacks.find(s => s.id === snack.id);
                      const quantity = selectedSnack ? selectedSnack.quantity : 0;
                      
                      return (
                        <div key={snack.id} className="bg-white/10 rounded-2xl p-4 border border-white/20">
                          <div className="text-center mb-3">
                            <div className="text-3xl mb-2">{snack.emoji}</div>
                            <h4 className="text-white font-semibold">{snack.name}</h4>
                            <p className="text-yellow-400 font-bold">₹{snack.price}</p>
                          </div>
                          
                          <div className="flex items-center justify-center space-x-3">
                            <button 
                              type="button"
                              onClick={() => handleSnackChange(snack.id, Math.max(0, quantity - 1))}
                              className="w-8 h-8 bg-red-500 text-white rounded-full font-bold hover:bg-red-600 transition-colors"
                            >
                              -
                            </button>
                            <span className="text-white font-bold w-8 text-center">{quantity}</span>
                            <button 
                              type="button"
                              onClick={() => handleSnackChange(snack.id, quantity + 1)}
                              className="w-8 h-8 bg-green-500 text-white rounded-full font-bold hover:bg-green-600 transition-colors"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20">
                  <h4 className="text-lg font-bold text-white mb-4">Booking Summary</h4>
                  <div className="space-y-3 text-white">
                    <div className="flex justify-between">
                      <span>Theatre:</span>
                      <span>{selectedTheatre.theatre.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Showtime:</span>
                      <span>{selectedTime}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Seats:</span>
                      <span className="font-mono">{selectedSeats.join(', ')}</span>
                    </div>
                    {parkingSlot && (
                      <div className="flex justify-between">
                        <span>Parking Slot:</span>
                        <span>{parkingSlot} (+₹100)</span>
                      </div>
                    )}
                    {acPreference === 'premium' && (
                      <div className="flex justify-between">
                        <span>Premium AC:</span>
                        <span>+₹{50 * selectedSeats.length}</span>
                      </div>
                    )}
                    {selectedSnacks.length > 0 && (
                      <div>
                        <div className="font-semibold mb-2">Snacks:</div>
                        {selectedSnacks.map(snack => (
                          <div key={snack.id} className="flex justify-between text-sm ml-4">
                            <span>{snack.name} x{snack.quantity}</span>
                            <span>₹{snack.price * snack.quantity}</span>
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="flex justify-between text-xl font-bold border-t border-white/20 pt-3">
                      <span>Total Amount:</span>
                      <span className="text-green-400">₹{calculateTotal()}</span>
                    </div>
                  </div>
                  
                  <button 
                    onClick={handleBooking}
                    disabled={booking}
                    className="w-full mt-6 bg-gradient-to-r from-green-500 to-blue-500 text-white py-4 px-8 rounded-2xl font-bold text-xl hover:from-green-600 hover:to-blue-600 transform hover:scale-105 transition-all duration-300 shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {booking ? (
                      <span className="flex items-center justify-center space-x-3">
                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                        <span>Processing...</span>
                      </span>
                    ) : (
                      ' Confirm Booking'
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;