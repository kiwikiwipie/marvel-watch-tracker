import React from 'react';

export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-red-500 mb-4">About Marvel Watch Tracker</h1>
      <p className="text-slate-300 leading-relaxed mb-4">
        This app helps MCU fans follow the complex Marvel Cinematic Universe storyline, including all key Phase films and connected streaming television series in structured viewing order.
      </p>
      <p className="text-slate-300 leading-relaxed">
        With Firebase integration, your watch state is saved automatically across all your devices when logged in.
      </p>
    </div>
  );
}