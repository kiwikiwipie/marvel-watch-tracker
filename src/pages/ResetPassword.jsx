import React, { useState } from 'react';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { Link } from 'react-router-dom';

export default function ResetPassword() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleReset = async (e) => {
    e.preventDefault();
    try {
      await sendPasswordResetEmail(auth, email);
      setMessage('Check your email inbox for password reset instructions.');
      setError('');
    } catch (err) {
      setError('Failed to send reset email.');
      setMessage('');
    }
  };

  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-slate-900 p-8 rounded-xl border border-slate-800">
        <h2 className="text-2xl font-bold text-center text-white mb-6">Reset Password</h2>
        {message && <div className="bg-green-500/20 border border-green-500 text-green-400 p-3 rounded mb-4 text-sm">{message}</div>}
        {error && <div className="bg-red-500/20 border border-red-500 text-red-400 p-3 rounded mb-4 text-sm">{error}</div>}
        <form onSubmit={handleReset} className="space-y-4">
          <div>
            <label className="block text-sm text-slate-400 mb-1">Email</label>
            <input 
              type="email" 
              required 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-white focus:outline-none focus:border-red-500"
            />
          </div>
          <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white py-2.5 rounded font-semibold transition">
            Send Reset Email
          </button>
        </form>
        <p className="text-center text-xs text-slate-400 mt-4">
          Back to <Link to="/login" className="text-red-400 hover:underline">Login</Link>
        </p>
      </div>
    </div>
  );
}