import React, { useState, useEffect } from 'react';
import { db, auth } from '../lib/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
import { marvelOrder } from '../data/marvelData';
import MovieCard from '../components/MovieCard';

export default function Dashboard() {
  const [watched, setWatched] = useState({});
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        try {
          const docRef = doc(db, 'users', currentUser.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setWatched(docSnap.data().watched || {});
          }
        } catch (err) {
          console.error("Error retrieving user data:", err);
        }
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleToggle = async (id) => {
    const updatedWatched = { ...watched, [id]: !watched[id] };
    setWatched(updatedWatched);

    if (user) {
      await setDoc(doc(db, 'users', user.uid), { watched: updatedWatched }, { merge: true });
    }
  };

  const movies = marvelOrder.filter((item) => item.type === 'Movie');
  const series = marvelOrder.filter((item) => item.type === 'Series' || item.type === 'TV Show');

  const totalCount = marvelOrder.length;
  const watchedCount = Object.values(watched).filter(Boolean).length;
  const progressPercent = Math.round((watchedCount / totalCount) * 100) || 0;

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        Loading your tracker...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header and Progress */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Marvel Watch Dashboard</h1>
            <p className="text-sm text-slate-400">Track your view progress across movies & series in order.</p>
          </div>
          <div className="text-right">
            <span className="text-2xl font-extrabold text-[#b5091d]">{watchedCount}</span>
            <span className="text-slate-400"> / {totalCount} Completed ({progressPercent}%)</span>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-slate-950 rounded-full h-3 border border-slate-800 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-[#b5091d] to-yellow-500 h-full transition-all duration-300" 
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Section 1: Movies */}
      <div className="mb-10">
        <h2 className="text-xl font-bold text-white mb-4 pb-2 border-b border-slate-800 flex items-center gap-2">
          <span>🎬</span> Movies
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {movies.map((item, index) => (
            <MovieCard 
              key={item.id} 
              item={item} 
              index={index} 
              isWatched={!!watched[item.id]} 
              onToggle={handleToggle} 
            />
          ))}
        </div>
      </div>

      {/* Section 2: TV Series */}
      <div>
        <h2 className="text-xl font-bold text-white mb-4 pb-2 border-b border-slate-800 flex items-center gap-2">
          <span>📺</span> TV Series
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {series.map((item, index) => (
            <MovieCard 
              key={item.id} 
              item={item} 
              index={index} 
              isWatched={!!watched[item.id]} 
              onToggle={handleToggle} 
            />
          ))}
        </div>
      </div>
    </div>
  );
}