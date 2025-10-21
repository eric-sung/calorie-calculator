'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
  const [isToolsOpen, setIsToolsOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm relative">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 relative">
            <Image
              src="/android-chrome-192x192.png"
              alt="Unnormal Calculator Logo"
              width={32}
              height={32}
              className="w-full h-auto"
              priority
            />
          </div>
          <span className="text-xl font-bold text-gray-800">Unnormal Calculator</span>
        </Link>
        
        <nav className="hidden md:flex items-center space-x-6">
          <Link href="/" className="text-gray-600 hover:text-blue-600 transition-colors">
            Home
          </Link>
          
          {/* Tools Dropdown */}
          <div className="relative group">
            <button 
              className="flex items-center text-gray-600 hover:text-blue-600 transition-colors"
              onClick={() => setIsToolsOpen(!isToolsOpen)}
            >
              Tools
              <svg 
                className={`w-4 h-4 ml-1 transition-transform ${isToolsOpen ? 'transform rotate-180' : ''}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            <div 
              className={`absolute left-0 w-72 bg-white rounded-lg shadow-lg py-2 z-10 ${isToolsOpen ? 'block' : 'hidden'} group-hover:block`}
              onMouseLeave={() => setIsToolsOpen(false)}
            >
              <Link 
                href="/calorie-tools" 
                className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600"
              >
                <div className="font-medium">Calorie Tools Collection</div>
                <p className="text-sm text-gray-500">All-in-one nutrition and fitness calculators</p>
              </Link>
              <Link 
                href="/converters" 
                className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600"
              >
                <div className="font-medium">Unit Converter</div>
                <p className="text-sm text-gray-500">Convert between different units</p>
              </Link>
              <Link 
                href="/video-tools" 
                className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600"
              >
                <div className="font-medium">Video Downloader</div>
                <p className="text-sm text-gray-500">Download videos from various platforms</p>
              </Link>
            </div>
          </div>
          
<Link href="/about" className="text-gray-600 hover:text-blue-600 transition-colors">
            About
          </Link>
          <Link href="/contact" className="text-gray-600 hover:text-blue-600 transition-colors">
            Contact
          </Link>
        </nav>
        
        <button className="md:hidden text-gray-600">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16m-7 6h7"
            />
          </svg>
        </button>
      </div>
    </header>
  );
}
