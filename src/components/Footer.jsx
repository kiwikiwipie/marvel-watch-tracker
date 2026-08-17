import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-6 text-center text-slate-400 text-sm">
      <p>© {new Date().getFullYear()} Marvel Chronological Watch Tracker. Built with React & Firebase.</p>
    </footer>
  );
}