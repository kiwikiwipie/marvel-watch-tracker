import React from 'react';

export default function Contact() {
  return (
    <div className="max-w-xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-[#b5091d] mb-6">Contact Us</h1>
      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label className="block text-sm font-medium mb-1">Name</label>
          <input type="text" className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-white focus:outline-none focus:border-[#b5091d]" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input type="email" className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-white focus:outline-none focus:border-[#b5091d]" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Message</label>
          <textarea rows="4" className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-white focus:outline-none focus:border-[#b5091d]" />
        </div>
        <button className="bg-[#b5091d] hover:bg-[#900717] w-full py-2 rounded font-semibold text-white transition">Send Message</button>
      </form>
    </div>
  );
}