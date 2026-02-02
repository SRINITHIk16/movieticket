import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { theatreAPI, movieAPI } from '../services/api';

const Showtimes = () => {
  const { theatreId } = useParams();
  const [theatre, setTheatre] = useState(null);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [theatreRes, moviesRes] = await Promise.all([
          theatreAPI.getTheatre(theatreId),
          movieAPI.getMovies()
        ]);
        setTheatre(theatreRes.data);
        setMovies(moviesRes.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [theatreId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-yellow-400"></div>
      </div>
    );
  }

  const showtimes = ['10:00 AM', '1:30 PM', '5:00 PM', '8:30 PM'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-red-500 mb-4">
             {theatre?.name} Showtimes
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {movies.map(movie => (
            <div key={movie.id} className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20">
              <img src={movie.image} alt={movie.title} className="w-full h-48 object-cover rounded-2xl mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">{movie.title}</h3>
              <p className="text-gray-300 mb-4">{movie.genre} • {movie.duration}</p>
              
              <div className="grid grid-cols-2 gap-2">
                {showtimes.map(time => (
                  <Link
                    key={time}
                    to={`/booking/${movie.id}`}
                    className="bg-gradient-to-r from-yellow-400 to-red-500 text-white py-2 px-4 rounded-lg text-center font-semibold hover:from-yellow-500 hover:to-red-600 transition-all duration-300"
                  >
                    {time}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Showtimes;