const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Enhanced movie data with genres
let movies = [
  // Action Movies
  {
    id: 1,
    title: "Avatar: The Way of Water",
    genre: "Action",
    subGenres: ["Adventure", "Sci-Fi"],
    duration: "192 min",
    rating: 8.1,
    price: 350,
    image: "https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
    description: "Jake Sully lives with his newfound family formed on the extrasolar moon Pandora."
  },
  {
    id: 2,
    title: "Top Gun: Maverick",
    genre: "Action",
    subGenres: ["Drama", "Thriller"],
    duration: "130 min",
    rating: 8.3,
    price: 300,
    image: "https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDaBO2i1DX17ljH.jpg",
    description: "After thirty years, Maverick is still pushing the envelope as a top naval aviator."
  },
  {
    id: 3,
    title: "Black Panther: Wakanda Forever",
    genre: "Action",
    subGenres: ["Adventure", "Drama"],
    duration: "161 min",
    rating: 7.3,
    price: 320,
    image: "https://image.tmdb.org/t/p/w500/sv1xJUazXeYqALzczSZ3O6nkH75.jpg",
    description: "The people of Wakanda fight to protect their home from intervening world powers."
  },
  // Comedy Movies
  {
    id: 4,
    title: "The Menu",
    genre: "Comedy",
    subGenres: ["Horror", "Thriller"],
    duration: "107 min",
    rating: 7.2,
    price: 280,
    image: "https://image.tmdb.org/t/p/w500/v31MsWhF9WFh7Qooq6xSBbmJxoG.jpg",
    description: "A couple travels to a coastal island to eat at an exclusive restaurant."
  },
  {
    id: 5,
    title: "Glass Onion",
    genre: "Comedy",
    subGenres: ["Mystery", "Crime"],
    duration: "139 min",
    rating: 7.1,
    price: 290,
    image: "https://image.tmdb.org/t/p/w500/vDGr1YdrlfbU9wxTOdpf3zChmv9.jpg",
    description: "Detective Benoit Blanc travels to Greece to peel back the layers of a mystery."
  },
  // Horror Movies
  {
    id: 6,
    title: "Smile",
    genre: "Horror",
    subGenres: ["Thriller", "Mystery"],
    duration: "115 min",
    rating: 6.5,
    price: 270,
    image: "https://image.tmdb.org/t/p/w500/aPqcQwu4VGEewPhagWNncDbJ9Xp.jpg",
    description: "After witnessing a bizarre, traumatic incident, Dr. Rose Cotter starts experiencing frightening occurrences."
  },
  {
    id: 7,
    title: "Barbarian",
    genre: "Horror",
    subGenres: ["Thriller"],
    duration: "102 min",
    rating: 7.0,
    price: 260,
    image: "https://image.tmdb.org/t/p/w500/idT5mnqPcJgSUnKnpBkOcYfNNaW.jpg",
    description: "A woman staying at an Airbnb discovers that the house she has rented is not what it seems."
  },
  // Drama Movies
  {
    id: 8,
    title: "The Whale",
    genre: "Drama",
    subGenres: ["Psychological"],
    duration: "117 min",
    rating: 7.7,
    price: 310,
    image: "https://image.tmdb.org/t/p/w500/jQ0gylJMxWSL490sy0RrPj9lmzI.jpg",
    description: "A reclusive English teacher attempts to reconnect with his estranged teenage daughter."
  }
];

let theatres = [
  {
    id: 1,
    name: "CinemaMax IMAX",
    location: "Downtown Mall, Level 3",
    address: "123 Main Street, Downtown",
    phone: "+1-555-0123",
    facilities: ["IMAX", "Dolby Atmos", "Recliner Seats", "Food Court", "Parking", "AC"],
    totalSeats: 150,
    seatLayout: {
      rows: 10,
      seatsPerRow: 15,
      premiumRows: [8, 9, 10],
      premiumPrice: 100,
      vipRows: [9, 10],
      vipPrice: 150
    }
  },
  {
    id: 2,
    name: "StarPlex Cinema",
    location: "City Center Mall",
    address: "456 Oak Avenue, City Center",
    phone: "+1-555-0456",
    facilities: ["4K Projection", "Surround Sound", "Parking", "Cafe", "AC"],
    totalSeats: 120,
    seatLayout: {
      rows: 8,
      seatsPerRow: 15,
      premiumRows: [7, 8],
      premiumPrice: 80,
      vipRows: [8],
      vipPrice: 120
    }
  },
  {
    id: 3,
    name: "Royal Theatre",
    location: "Heritage District",
    address: "789 Heritage Lane, Old Town",
    phone: "+1-555-0789",
    facilities: ["Classic Ambiance", "Premium Seating", "Valet Parking", "Bar"],
    totalSeats: 100,
    seatLayout: {
      rows: 10,
      seatsPerRow: 10,
      premiumRows: [8, 9, 10],
      premiumPrice: 120,
      vipRows: [10],
      vipPrice: 200
    }
  }
];

let showtimes = [
  {
    id: 1,
    movieId: 1,
    theatreId: 1,
    date: "2024-01-15",
    times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"],
    bookedSeats: {
      "10:00 AM": ["A1", "A2", "B5", "C10", "H8", "H9"],
      "1:30 PM": ["A3", "B1", "C7", "D5", "E12"],
      "5:00 PM": ["F1", "F2", "G8", "H10", "I5"],
      "8:30 PM": ["A1", "B3", "C5", "D7", "E9", "F11"]
    }
  },
  {
    id: 2,
    movieId: 2,
    theatreId: 2,
    date: "2024-01-15",
    times: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"],
    bookedSeats: {
      "11:00 AM": ["A1", "A2", "B3"],
      "2:30 PM": ["C5", "D6", "E7"],
      "6:00 PM": ["F8", "G9", "H10"],
      "9:30 PM": ["A4", "B5", "C6"]
    }
  }
];

let bookings = [];
let bookingId = 1;

// Routes
app.get('/api/movies', (req, res) => {
  const { genre } = req.query;
  let filteredMovies = movies;
  
  if (genre && genre !== 'All') {
    filteredMovies = movies.filter(movie => movie.genre === genre);
  }
  
  res.json(filteredMovies);
});

app.get('/api/genres', (req, res) => {
  const genres = ['All', ...new Set(movies.map(movie => movie.genre))];
  res.json(genres);
});

app.get('/api/theatres', (req, res) => {
  res.json(theatres);
});

app.get('/api/theatres/:id', (req, res) => {
  const theatreId = parseInt(req.params.id);
  const theatre = theatres.find(t => t.id === theatreId);
  
  if (!theatre) {
    return res.status(404).json({ error: 'Theatre not found' });
  }
  
  res.json(theatre);
});

app.get('/api/showtimes/:movieId', (req, res) => {
  const movieId = parseInt(req.params.movieId);
  const movieShowtimes = showtimes.filter(show => show.movieId === movieId);
  
  const detailedShowtimes = movieShowtimes.map(show => ({
    ...show,
    theatre: theatres.find(t => t.id === show.theatreId)
  }));
  
  res.json(detailedShowtimes);
});

app.get('/api/seats/:theatreId/:movieId/:time', (req, res) => {
  const { theatreId, movieId, time } = req.params;
  
  const showtime = showtimes.find(s => 
    s.theatreId === parseInt(theatreId) && 
    s.movieId === parseInt(movieId)
  );
  
  const theatre = theatres.find(t => t.id === parseInt(theatreId));
  
  if (!showtime || !theatre) {
    return res.status(404).json({ error: 'Showtime or theatre not found' });
  }
  
  const bookedSeats = showtime.bookedSeats[time] || [];
  
  res.json({
    theatre,
    bookedSeats,
    availableSeats: theatre.totalSeats - bookedSeats.length
  });
});

app.post('/api/bookings', (req, res) => {
  const { movieId, movieTitle, theatreId, theatreName, showtime, seats, seatNumbers, totalPrice, customerName, email } = req.body;
  
  const booking = {
    id: bookingId++,
    movieId,
    movieTitle,
    theatreId,
    theatreName,
    showtime,
    seats,
    seatNumbers,
    totalPrice,
    customerName,
    email,
    bookingDate: new Date().toISOString()
  };
  
  // Update booked seats
  const showtimeIndex = showtimes.findIndex(s => s.movieId === movieId && s.theatreId === theatreId);
  if (showtimeIndex !== -1) {
    if (!showtimes[showtimeIndex].bookedSeats[showtime]) {
      showtimes[showtimeIndex].bookedSeats[showtime] = [];
    }
    showtimes[showtimeIndex].bookedSeats[showtime].push(...seatNumbers);
  }
  
  bookings.push(booking);
  res.status(201).json(booking);
});

app.get('/api/bookings', (req, res) => {
  res.json(bookings);
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Movies API: http://localhost:${PORT}/api/movies`);
  console.log(`Theatres API: http://localhost:${PORT}/api/theatres`);
});