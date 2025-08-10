import React, { useState } from 'react';
import { Search, Menu, X } from 'lucide-react';
import Logo from "../assets/img/logo.png";
import { Link } from 'react-router-dom';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'News', path: '/news' },
    { name: 'Matches', path: '/matches' },
    { name: 'Videos', path: '/videos' },
    { name: 'Players', path: '/players' },
    { name: 'About', path: '/about/text' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/30 backdrop-blur-md border-b border-white/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link 
              to="/"
              className="flex items-center justify-center bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 p-2 sm:p-3 rounded-2xl sm:rounded-3xl transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105"
            >
              <img src={Logo} alt="Logo" className="h-5 w-20" />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1 bg-gray-50 px-2 py-2 rounded-full shadow-inner">
            {navLinks.map(({ name, path }) => (
              <Link
                key={name}
                to={path}
                className="px-4 py-2.5 rounded-full text-sm font-medium text-gray-700 hover:bg-green-500 hover:text-white transition-all duration-200 hover:shadow-md transform hover:scale-105"
              >
                {name}
              </Link>
            ))}
          </nav>

          {/* Desktop Search */}
          <div className="hidden md:flex items-center flex-shrink-0">
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                className="w-48 lg:w-56 border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 rounded-full px-4 py-2.5 pr-12 text-sm bg-gray-50 focus:bg-white transition-all duration-200 focus:outline-none placeholder-gray-500"
              />
              <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-green-500 hover:bg-green-600 p-2 rounded-full transition-colors duration-200 shadow-md hover:shadow-lg">
                <Search className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 rounded-full hover:bg-gray-100 active:bg-gray-200 transition-colors duration-200"
            onClick={toggleMobileMenu}
            aria-label="Toggle mobile menu"
            aria-expanded={isMobileMenuOpen}
          >
            <div className="relative w-6 h-6">
              <Menu 
                className={`w-6 h-6 absolute transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0 rotate-180' : 'opacity-100 rotate-0'}`} 
              />
              <X 
                className={`w-6 h-6 absolute transition-all duration-300 ${isMobileMenuOpen ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-180'}`} 
              />
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
          <nav className="py-4 space-y-2">
            {/* Mobile Navigation Links */}
            <div className="grid grid-cols-2 gap-2 mb-4">
              {navLinks.map(({ name, path }) => (
                <Link
                  key={name}
                  to={path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-4 py-3 rounded-xl text-gray-700 hover:bg-green-500 hover:text-white font-medium transition-all duration-200 text-sm bg-gray-50 hover:shadow-md transform hover:scale-105 active:scale-95"
                >
                  {name}
                </Link>
              ))}
            </div>
            
            {/* Mobile Search */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                className="w-full border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 rounded-xl px-4 py-3 pr-12 text-sm bg-gray-50 focus:bg-white transition-all duration-200 focus:outline-none placeholder-gray-500"
              />
              <button className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-green-500 hover:bg-green-600 p-2 rounded-full transition-colors duration-200 shadow-md">
                <Search className="w-4 h-4 text-white" />
              </button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
