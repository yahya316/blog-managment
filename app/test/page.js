"use client";

import React, { useState } from 'react';

const ModernistArchitectThemeFinal = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Define the Tailwind classes for each mode
  const darkTheme = {
    bg: 'bg-[#1F1F1F]',
    text: 'text-[#D4D4D4]',
    card: 'bg-[#2A2A2A] border-[#3F3F3F]',
    accent: 'bg-[#D2796D] hover:bg-[#C06A5F]',
    accentText: 'text-white',
    navHover: 'hover:text-[#D2796D]',
    toggleBtn: 'bg-gray-700 text-white',
  };

  const lightTheme = {
    bg: 'bg-[#F4F4F4]',
    text: 'text-[#333333]',
    card: 'bg-white border-gray-300',
    accent: 'bg-[#D2796D] hover:bg-[#C06A5F]',
    accentText: 'text-white',
    navHover: 'hover:text-[#D2796D]',
    toggleBtn: 'bg-gray-300 text-gray-800',
  };

  const currentTheme = isDarkMode ? darkTheme : lightTheme;

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Lato:wght@400;700&family=Montserrat:wght@700;800&display=swap');

        body {
          font-family: 'Lato', sans-serif;
        }

        h1, h2, h3, h4, h5, h6 {
          font-family: 'Montserrat', sans-serif;
        }
      `}</style>
      
      <div className={`${currentTheme.bg} ${currentTheme.text} min-h-screen transition-colors duration-500`}>
        <header className={`py-6 px-8 border-b ${isDarkMode ? 'border-gray-700' : 'border-gray-300'} transition-colors duration-500`}>
          <nav className="flex justify-between items-center max-w-6xl mx-auto">
            <a href="#" className={`text-xl font-montserrat font-bold tracking-wider ${currentTheme.navHover}`}>
              The Studio
            </a>
            <ul className="flex space-x-6">
              <li>
                <a href="#" className={`transition duration-300 ${currentTheme.navHover}`}>Works</a>
              </li>
              <li>
                <a href="#" className={`transition duration-300 ${currentTheme.navHover}`}>Concepts</a>
              </li>
              <li>
                <a href="#" className={`transition duration-300 ${currentTheme.navHover}`}>Contact</a>
              </li>
            </ul>
            {/* Dark/Light Mode Toggle Button */}
            <button
              onClick={toggleTheme}
              className={`py-2 px-4 rounded-full text-sm font-semibold ${currentTheme.toggleBtn} transition-colors duration-500`}
            >
              {isDarkMode ? 'Light Mode' : 'Dark Mode'}
            </button>
          </nav>
        </header>

        <main className="max-w-6xl mx-auto px-8 py-16">
          {/* Hero Section */}
          <section className="text-center mb-24">
            <h1 className="text-5xl font-montserrat font-extrabold leading-tight mb-4 tracking-tight">
              Building with purpose and precision.
            </h1>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              A creative developer who designs clean, functional, and timeless solutions.
            </p>
            <a href="#" className={`mt-8 inline-block font-montserrat font-semibold py-3 px-8 rounded-full ${currentTheme.accent} ${currentTheme.accentText} transition duration-300`}>
              Explore My Work
            </a>
          </section>

          {/* Featured Projects Section */}
          <section className="mb-24">
            <h2 className="text-3xl font-montserrat font-bold mb-8">Featured Projects</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Project Card */}
              <div className={`group ${currentTheme.card} rounded-lg overflow-hidden shadow-lg transform transition duration-300 hover:scale-105`}>
                <div className="p-6">
                  <h3 className="text-xl font-montserrat font-semibold mb-2">The Monolith</h3>
                  <p className="text-sm text-gray-500">UI/UX Design</p>
                </div>
              </div>
              {/* Project Card */}
              <div className={`group ${currentTheme.card} rounded-lg overflow-hidden shadow-lg transform transition duration-300 hover:scale-105`}>
                <div className="p-6">
                  <h3 className="text-xl font-montserrat font-semibold mb-2">Project: The Grid</h3>
                  <p className="text-sm text-gray-500">Front-End Development</p>
                </div>
              </div>
              {/* Project Card */}
              <div className={`group ${currentTheme.card} rounded-lg overflow-hidden shadow-lg transform transition duration-300 hover:scale-105`}>
                <div className="p-6">
                  <h3 className="text-xl font-montserrat font-semibold mb-2">Project: The Blueprint</h3>
                  <p className="text-sm text-gray-500">Visual Identity</p>
                </div>
              </div>
            </div>
          </section>

          {/* Recent Blog Posts Section */}
          <section>
            <h2 className="text-3xl font-montserrat font-bold mb-8">Recent Thoughts</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Blog Post Card */}
              <div className={`group ${currentTheme.card} rounded-lg overflow-hidden shadow-lg transform transition duration-300 hover:scale-105`}>
                <div className="p-6">
                  <h3 className="text-xl font-montserrat font-semibold mb-2">Concept: Less is More</h3>
                  <p className="text-sm text-gray-500">On Design Simplicity</p>
                </div>
              </div>
              {/* Blog Post Card */}
              <div className={`group ${currentTheme.card} rounded-lg overflow-hidden shadow-lg transform transition duration-300 hover:scale-105`}>
                <div className="p-6">
                  <h3 className="text-xl font-montserrat font-semibold mb-2">The Architecture of Code</h3>
                  <p className="text-sm text-gray-500">Software Development</p>
                </div>
              </div>
              {/* Blog Post Card */}
              <div className={`group ${currentTheme.card} rounded-lg overflow-hidden shadow-lg transform transition duration-300 hover:scale-105`}>
                <div className="p-6">
                  <h3 className="text-xl font-montserrat font-semibold mb-2">Building for Scale</h3>
                  <p className="text-sm text-gray-500">Technology & Strategy</p>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer className={`py-8 px-8 border-t ${isDarkMode ? 'border-gray-700' : 'border-gray-300'} mt-16 text-center text-gray-500 transition-colors duration-500`}>
          <p>© 2025 The Studio. All rights reserved.</p>
        </footer>
      </div>
    </>
  );
};

export default ModernistArchitectThemeFinal;