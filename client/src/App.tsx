import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const endpoint = isLogin ? 'login' : 'signup';
    const apiUrl =
      import.meta.env.VITE_API_URL || 'http://localhost:5000';

    try {
      const res = await fetch(`${apiUrl}/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();
      setMessage(data.message);

      if (res.ok && isLogin) {
        // Successful login → go to home
        navigate('/home');
      }
    } catch (error) {
      setMessage('Failed to connect to the server.');
    }
  };

  return (
    <div className="w-full max-w-xs mx-auto mt-20 p-8 border border-gray-700 rounded-lg bg-gray-900 shadow-md">
      <h2 className="text-2xl font-bold text-center mb-6 text-white">
        {isLogin ? 'Login' : 'Sign Up'}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 text-sm font-medium text-gray-300">
            Username:
          </label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className="w-full p-2 bg-gray-800 border border-gray-600 rounded-md text-white focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block mb-1 text-sm font-medium text-gray-300">
            Password:
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full p-2 bg-gray-800 border border-gray-600 rounded-md text-white focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <button
          type="submit"
          className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 rounded-md text-white font-semibold transition-colors"
        >
          {isLogin ? 'Login' : 'Sign Up'}
        </button>
      </form>

      <button
        onClick={() => {
          setIsLogin(!isLogin);
          setMessage('');
        }}
        className="w-full mt-4 text-sm text-center text-blue-400 hover:underline"
      >
        {isLogin ? 'Create an account' : 'Already have an account? Login'}
      </button>

      {message && (
        <p className="mt-4 text-center text-sm text-red-400">{message}</p>
      )}
    </div>
  );
}

export default App;
