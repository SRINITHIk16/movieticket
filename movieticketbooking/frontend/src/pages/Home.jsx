import { useState, useEffect } from 'react';
import { movieAPI } from '../services/api';
import MovieCard from '../components/MovieCard';

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [moviesResponse, genresResponse] = await Promise.all([
          movieAPI.getMovies(),
          movieAPI.getGenres()
        ]);
        
        setMovies(moviesResponse.data);
        setGenres(genresResponse.data);
        setError(null);
      } catch (error) {
        console.error('Error fetching data:', error);
        setError('Failed to load movies. Please make sure the backend server is running.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleGenreChange = async (genre) => {
    setSelectedGenre(genre);
    setLoading(true);
    
    try {
      const response = await movieAPI.getMovies();
      let filteredMovies = response.data;
      
      if (genre !== 'All') {
        filteredMovies = response.data.filter(movie => movie.genre === genre);
      }
      
      setMovies(filteredMovies);
      setError(null);
    } catch (error) {
      console.error('Error fetching movies by genre:', error);
      setError('Failed to filter movies.');
    } finally {
      setLoading(false);
    }
  };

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
          <p className="text-white text-xl font-semibold">Loading Movies...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 py-24 sm:py-32">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 mb-6 animate-pulse">
              CinemaWorld
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
              Experience the magic of cinema with premium comfort and cutting-edge technology. 
              Book your tickets now for an unforgettable movie experience!
            </p>
          </div>
        </div>
      </div>

      {/* Genre Filter */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {genres.length > 0 && (
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white mb-6">Browse by Genre</h2>
            <div className="flex flex-wrap justify-center gap-3">
                  {genres.map((genre) => (
                <button
                  key={genre}
                  onClick={() => handleGenreChange(genre)}
                  className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                    selectedGenre === genre
                      ? 'bg-gradient-to-r from-yellow-400 to-red-500 text-white shadow-lg scale-105'
                      : 'bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white'
                  }`}
                >
                  {genre === 'All' ? 'All Movies' :
                   genre === 'Action' ? 'Action' :
                   genre === 'Comedy' ? 'Comedy' :
                   genre === 'Horror' ? 'Horror' :
                   genre === 'Drama' ? 'Drama' : genre}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Movies Section */}
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-white">
            {selectedGenre === 'All' ? 'All Movies' : `${selectedGenre} Movies`}
          </h3>
          <p className="text-gray-300 mt-2">{movies.length} movies available</p>
        </div>
        
        {movies.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {movies.map((movie, index) => (
              <div key={movie.id} className="animate-fade-in-up" style={{animationDelay: `${index * 0.1}s`}}>
                <MovieCard movie={movie} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4"></div>
            <h3 className="text-2xl font-bold text-white mb-4">No Movies Found</h3>
            <p className="text-gray-300">
              {selectedGenre === 'All' 
                ? 'No movies are currently available. Please check back later.' 
                : `No movies available in the ${selectedGenre} genre.`}
            </p>
          </div>
        )}
      </div>

      {/* Features Section */}
      <div className="bg-black/30 backdrop-blur-lg py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="text-4xl font-bold text-white text-center mb-16">Why Choose CinemaWorld?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center group">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-2xl">
                <span className="text-3xl text-white font-bold"></span>
              </div>
              <h4 className="text-2xl font-bold text-white mb-4">Latest Movies</h4>
              <p className="text-gray-300 text-lg leading-relaxed">
                Watch the newest releases across all genres in stunning 4K quality
              </p>
            </div>
            <div className="text-center group">
              <div className="bg-gradient-to-br from-blue-500 to-cyan-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-2xl">
                <span className="text-3xl text-white font-bold">T</span>
              </div>
              <h4 className="text-2xl font-bold text-white mb-4">Premium Theatres</h4>
              <p className="text-gray-300 text-lg leading-relaxed">
                Multiple theatre options with luxury seating and premium amenities
              </p>
            </div>
            <div className="text-center group">
              <div className="bg-gradient-to-br from-green-500 to-teal-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-2xl">
                <span className="text-3xl text-white font-bold">B</span>
              </div>
              <h4 className="text-2xl font-bold text-white mb-4">Easy Booking</h4>
              <p className="text-gray-300 text-lg leading-relaxed">
                Select your seats, choose showtimes, and book instantly
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;