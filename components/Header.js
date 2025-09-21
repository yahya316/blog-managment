'use client';
import { useState, useEffect } from 'react';

export default function Header() {
  const [currentImage, setCurrentImage] = useState(0);

  // Array of background images for the carousel
  const images = [
    '/img-1.jpg',
    '/img-2.jpg',
    '/img-3.jpg',
  ];

  // Auto-swipe every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <header className="relative h-64 md:h-80 lg:h-96 overflow-hidden" style={{ backgroundColor: 'var(--background)' }}>
      {/* Carousel Images */}
      <div className="absolute inset-0">
        {images.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${
              index === currentImage ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              backgroundImage: `url(${image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          />
        ))}
      </div>
      
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-black/40"></div>
      
      {/* Hero Text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
        <h1 className="text-2xl md:text-4xl font-bold mb-2 font-montserrat max-w-2xl">
          Welcome to Our Platform
        </h1>
        <p className="text-sm md:text-lg max-w-2xl opacity-90">
          Discover insightful blogs, share your ideas, and join our community of creators.
        </p>
      </div>
    </header>
  );
}