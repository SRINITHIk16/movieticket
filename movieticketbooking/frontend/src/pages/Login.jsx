import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      localStorage.setItem('user', JSON.stringify({ email }));
      navigate('/');
    } else {
      alert('Please fill in all fields');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-yellow-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-yellow-400 to-red-500 rounded-full mb-4 shadow-2xl">
            <span className="text-2xl"></span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">
            {isLogin ? 'Welcome Back!' : 'Join CinemaWorld'}
          </h1>
          <p className="text-gray-300 text-lg">
            {isLogin ? 'Sign in to book your favorite movies' : 'Create account to get started'}
          </p>
        </div>

        {/* Login Form */}
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div>
                <label className="block text-white text-sm font-semibold mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-4 bg-white/20 border border-white/30 rounded-xl text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-300"
                    placeholder="Enter your email"
                    required
                  />
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                    <span className="text-gray-400">@</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-white text-sm font-semibold mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-4 bg-white/20 border border-white/30 rounded-xl text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-300"
                    placeholder="Enter your password"
                    required
                  />
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                    <span className="text-gray-400"></span>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 text-white py-4 px-6 rounded-xl font-bold text-lg hover:from-yellow-500 hover:via-red-600 hover:to-pink-600 transform hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-yellow-500/25"
            >
              {isLogin ? ' Sign In' : ' Create Account'}
            </button>
          </form>

          {/* Toggle Login/Register */}
          <div className="mt-8 text-center">
            <p className="text-gray-300 mb-4">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
            </p>
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-yellow-400 hover:text-yellow-300 font-semibold transition-colors duration-300"
            >
              {isLogin ? 'Create New Account' : 'Sign In Instead'}
            </button>
          </div>

          {/* Demo Info */}
          <div className="mt-8 p-4 bg-blue-500/20 rounded-xl border border-blue-400/30">
            <p className="text-blue-200 text-sm text-center">
              <span className="font-semibold">Demo:</span> Use any email and password to continue
            </p>
          </div>
        </div>

        {/* Social Login */}
        <div className="mt-8 text-center">
          <p className="text-gray-400 mb-4">Or continue with</p>
          <div className="flex justify-center space-x-4">
            <button className="bg-white/10 backdrop-blur-lg p-3 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300">
              <span className="text-xl text-blue-400 font-bold">f</span>
            </button>
            <button className="bg-white/10 backdrop-blur-lg p-3 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300">
              <span className="text-xl text-blue-300 font-bold">t</span>
            </button>
            <button className="bg-white/10 backdrop-blur-lg p-3 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300">
              <span className="text-xl text-red-400 font-bold">G</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;