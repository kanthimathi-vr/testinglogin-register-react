import React, { useState } from 'react';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';

function App() {
  const [currentPage, setCurrentPage] = useState('login');

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <nav className="flex justify-center space-x-4 p-4 bg-white shadow-md">
        <button
          onClick={() => setCurrentPage('login')}
          className={`px-4 py-2 rounded-md font-medium transition-colors ${
            currentPage === 'login'
              ? 'bg-blue-500 text-white'
              : 'text-gray-700 hover:bg-gray-200'
          }`}
        >
          Login
        </button>
        <button
          onClick={() => setCurrentPage('register')}
          className={`px-4 py-2 rounded-md font-medium transition-colors ${
            currentPage === 'register'
              ? 'bg-green-500 text-white'
              : 'text-gray-700 hover:bg-gray-200'
          }`}
        >
          Register
        </button>
      </nav>

      <main>
        {currentPage === 'login' && <LoginPage />}
        {currentPage === 'register' && <RegisterPage />}
      </main>
    </div>
  );
}

export default App;