"use client";

import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-blue-600 text-white font-bold flex items-center justify-center">
            C
          </span>
          <span className="font-bold text-lg text-gray-900">Careerly AI</span>
        </a>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="px-3 py-1.5 rounded-lg border border-gray-200 text-sm text-gray-700 hover:bg-gray-100"
        >
           ☰
        </button>
      </div>

      {menuOpen && (
        <nav className="bg-white border-b border-gray-200 px-6 py-4 space-y-2.5">
          <a href="#home" onClick={() => setMenuOpen(false)} className="block text-sm text-gray-700 hover:text-blue-600">Home</a>
          <a href="#journey" onClick={() => setMenuOpen(false)} className="block text-sm text-gray-700 hover:text-blue-600">How It Works</a>
          <a href="#explore" onClick={() => setMenuOpen(false)} className="block text-sm text-gray-700 hover:text-blue-600">Careers</a>
          <a href="#programs" onClick={() => setMenuOpen(false)} className="block text-sm text-gray-700 hover:text-blue-600">Services</a>
          <a href="#mentorship" onClick={() => setMenuOpen(false)} className="block text-sm text-gray-700 hover:text-blue-600">Mentors</a>
          <a href="#contact" onClick={() => setMenuOpen(false)} className="block text-sm text-gray-700 hover:text-blue-600">Contact</a>
        </nav>
      )}
    </header>
  );
}