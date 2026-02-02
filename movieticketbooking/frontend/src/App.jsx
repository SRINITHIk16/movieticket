import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Theatres from './pages/Theatres';
import TheatreDetails from './pages/TheatreDetails';
import Showtimes from './pages/Showtimes';
import Booking from './pages/Booking';
import Bookings from './pages/Bookings';
import Login from './pages/Login';
import './App.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/theatres" element={<Theatres />} />
            <Route path="/theatre/:id" element={<TheatreDetails />} />
            <Route path="/showtimes/:theatreId" element={<Showtimes />} />
            <Route path="/booking/:movieId" element={<Booking />} />
            <Route path="/bookings" element={<Bookings />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App