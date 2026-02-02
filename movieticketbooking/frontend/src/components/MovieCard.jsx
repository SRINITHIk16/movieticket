import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => {
  return (
    <div className="group relative bg-white/10 backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl border border-white/20 hover:border-yellow-400/50 transform hover:scale-105 hover:-translate-y-2 transition-all duration-500">
      {/* Movie Poster */}
      <div className="relative overflow-hidden">
        <img 
          src={movie.image} 
          alt={movie.title} 
          className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        {/* Rating Badge */}
        <div className="absolute top-4 right-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-3 py-2 rounded-full font-bold text-sm flex items-center space-x-1 shadow-xl">
          <span>{movie.rating}</span>
        </div>

        {/* Hover Play Button */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="bg-white/20 backdrop-blur-lg rounded-full p-4 border border-white/30">
            <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-red-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xl ml-1">▶</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Movie Details */}
      <div className="p-6">
        <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-yellow-400 transition-colors duration-300">
          {movie.title}
        </h3>
        
        <div className="space-y-2 mb-6">
          <div className="flex items-center space-x-2 text-gray-300">
            <span className="text-purple-400">Genre:</span>
            <span className="text-sm">{movie.genre}</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-300">
            <span className="text-blue-400">Duration:</span>
            <span className="text-sm">{movie.duration}</span>
          </div>
        </div>
        
        {/* Price */}
        <div className="flex justify-between items-center mb-6">
          <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
            ₹{movie.price}
          </div>
          <div className="text-gray-400 text-sm">per ticket</div>
        </div>
        
        {/* Book Button */}
        <Link
          to={`/booking/${movie.id}`}
          className="block w-full bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 text-white py-4 px-6 rounded-2xl text-center font-bold text-lg hover:from-yellow-500 hover:via-red-600 hover:to-pink-600 transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-yellow-500/25"
        >
          Book Now
        </Link>
      </div>

      {/* Glow Effect */}
      <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute inset-0 rounded-3xl shadow-2xl shadow-yellow-400/20"></div>
      </div>
    </div>
  );
};

export default MovieCard;