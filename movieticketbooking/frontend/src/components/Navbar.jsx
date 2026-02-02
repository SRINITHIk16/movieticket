import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 backdrop-blur-lg border-b border-gray-700/50 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="bg-gradient-to-r from-yellow-400 to-red-500 p-2 rounded-lg group-hover:scale-110 transition-transform duration-200">
              <span className="text-white text-xl font-bold">CW</span>
            </div>
            <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-red-500">
              CinemaWorld
            </span>
          </Link>
          
          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className="text-gray-300 hover:text-white px-3 py-2 rounded-lg hover:bg-white/10 transition-all duration-200 font-medium"
            >
               Movies
            </Link>
            <Link 
              to="/theatres" 
              className="text-gray-300 hover:text-white px-3 py-2 rounded-lg hover:bg-white/10 transition-all duration-200 font-medium"
            >
               Theatres
            </Link>
            <Link 
              to="/bookings" 
              className="text-gray-300 hover:text-white px-3 py-2 rounded-lg hover:bg-white/10 transition-all duration-200 font-medium"
            >
               My Bookings
            </Link>
          </div>
          
          {/* Login Button */}
          <div className="flex items-center space-x-4">
            <Link
              to="/login"
              className="bg-gradient-to-r from-yellow-400 to-red-500 text-white px-6 py-2 rounded-lg hover:from-yellow-500 hover:to-red-600 transition-all duration-200 font-medium"
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;