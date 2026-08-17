import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="min-h-[calc(100vh-8rem)] bg-slate-950 flex flex-col justify-center items-center px-4 text-center">
      <h1 className="text-4xl sm:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#b5091d] to-yellow-500 mb-6">
        MARVEL CINEMATIC TRACKER
      </h1>
      <p className="max-w-2xl text-slate-300 text-lg mb-8">
        Track every movie and series in the MCU chronological and viewing order. Check off entries as you watch and save your progress in real-time.
      </p>
      <div className="flex space-x-4">
        <Link 
          to="/dashboard" 
          className="bg-[#b5091d] hover:bg-[#900717] text-white font-bold py-3 px-8 rounded-lg shadow-lg transition"
        >
          View Watch Order
        </Link>
        <Link 
          to="/register" 
          className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold py-3 px-8 rounded-lg transition"
        >
          Create Account
        </Link>
      </div>
    </div>
  );
}