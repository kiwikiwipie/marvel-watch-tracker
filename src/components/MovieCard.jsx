import React from 'react';
import { Check, Tv, Film } from 'lucide-react';

export default function MovieCard({ item, index, isWatched, onToggle }) {
  return (
    <div 
      onClick={() => onToggle(item.id)}
      className={`p-4 border rounded-xl transition-all cursor-pointer flex items-center justify-between ${
        isWatched 
          ? 'bg-[#b5091d]/10 border-[#b5091d] text-gray-200' 
          : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 text-gray-300'
      }`}
    >
      <div className="flex items-center space-x-3">
        <span className="text-xs font-mono text-slate-500 w-6">#{index + 1}</span>
        
        <div 
          className={`w-6 h-6 rounded border flex items-center justify-center transition-colors ${
            isWatched ? 'bg-[#b5091d] border-[#b5091d] text-white' : 'border-slate-600 bg-slate-800'
          }`}
        >
          {isWatched && <Check className="w-4 h-4 stroke-[3]" />}
        </div>

        <div>
          <p className={`font-semibold text-sm sm:text-base ${isWatched ? 'line-through text-slate-400' : 'text-white'}`}>
            {item.title}
          </p>
          <div className="flex items-center space-x-2 text-xs text-slate-400 mt-1">
            <span className="flex items-center space-x-1">
              {item.type === 'Movie' ? <Film className="w-3 h-3" /> : <Tv className="w-3 h-3" />}
              <span>{item.type}</span>
            </span>
            <span>•</span>
            <span className="text-[#b5091d] font-medium">{item.phase}</span>
          </div>
        </div>
      </div>
    </div>
  );
}