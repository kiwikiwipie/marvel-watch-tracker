import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { auth } from '../lib/firebase';
import { signOut } from 'firebase/auth';
import { Menu, X, Film } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/login');
  };

  return (
    <nav className="bg-slate-900 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2 text-[#b5091d] font-extrabold text-xl tracking-wider">
              <Film className="w-6 h-6" />
              <span>MARVEL TRACKER</span>
            </Link>
            <div className="hidden md:block ml-10 space-x-4">
              <Link to="/" className="hover:text-[#b5091d] px-3 py-2 text-sm font-medium">Home</Link>
              <Link to="/about" className="hover:text-[#b5091d] px-3 py-2 text-sm font-medium">About</Link>
              <Link to="/tips" className="hover:text-[#b5091d] px-3 py-2 text-sm font-medium">Watch Tips</Link>
              <Link to="/contact" className="hover:text-[#b5091d] px-3 py-2 text-sm font-medium">Contact</Link>
              {currentUser && (
                <Link to="/dashboard" className="text-[#b5091d] hover:opacity-80 font-semibold px-3 py-2 text-sm">Dashboard</Link>
              )}
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            {currentUser ? (
              <button 
                onClick={handleLogout}
                className="bg-[#b5091d] hover:bg-[#900717] text-white px-4 py-2 rounded-md text-sm font-medium transition"
              >
                Logout
              </button>
            ) : (
              <>
                <Link to="/login" className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium">Login</Link>
                <Link to="/register" className="bg-[#b5091d] hover:bg-[#900717] text-white px-4 py-2 rounded-md text-sm font-medium transition">Register</Link>
              </>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-400 hover:text-white focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 px-2 pt-2 pb-3 space-y-1">
          <Link to="/" className="block hover:bg-slate-800 px-3 py-2 rounded-md text-base font-medium">Home</Link>
          <Link to="/about" className="block hover:bg-slate-800 px-3 py-2 rounded-md text-base font-medium">About</Link>
          <Link to="/tips" className="block hover:bg-slate-800 px-3 py-2 rounded-md text-base font-medium">Watch Tips</Link>
          <Link to="/contact" className="block hover:bg-slate-800 px-3 py-2 rounded-md text-base font-medium">Contact</Link>
          {currentUser ? (
            <>
              <Link to="/dashboard" className="block text-[#b5091d] hover:bg-slate-800 px-3 py-2 rounded-md text-base font-medium">Dashboard</Link>
              <button onClick={handleLogout} className="w-full text-left bg-[#b5091d] hover:bg-[#900717] text-white px-3 py-2 rounded-md text-base font-medium">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="block hover:bg-slate-800 px-3 py-2 rounded-md text-base font-medium">Login</Link>
              <Link to="/register" className="block bg-[#b5091d] hover:bg-[#900717] text-white px-3 py-2 rounded-md text-base font-medium">Register</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}