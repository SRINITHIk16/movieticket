import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const movieAPI = {
  getMovies: () => api.get('/movies'),
  getGenres: () => api.get('/genres'),
};

export const theatreAPI = {
  getTheatres: () => api.get('/theatres'),
  getTheatre: (id) => api.get(`/theatres/${id}`),
};

export const showtimeAPI = {
  getShowtimes: (movieId) => api.get(`/showtimes/${movieId}`),
  getSeats: (theatreId, movieId, time) => api.get(`/seats/${theatreId}/${movieId}/${encodeURIComponent(time)}`),
};

export const bookingAPI = {
  createBooking: (bookingData) => api.post('/bookings', bookingData),
  getBookings: () => api.get('/bookings'),
};

export default api;