import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
// 👇 YEH IMPORT HATA DIYA - Button use nahi ho raha
// import Button from '../ui/Button';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'PC Matic Support', path: '/pc-matic-support' },
    { name: 'AI Chat', path: '/ai-chat-support' },
    { name: 'Premium Service', path: '/ai-chatbot' },
    { name: 'Plans', path: '/plans' },
    { name: 'Support', path: '/support' }
  ];

  const secondaryLinks = [
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <header className="bg-gray-900 text-white sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold flex items-center space-x-2">
            <span className="text-blue-400">🛡️</span>
            <span>PC Matic Experts</span>
          </Link>

          {/* Desktop Navigation - Main Links */}
          <nav className="hidden lg:flex space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`hover:text-blue-400 transition text-sm font-medium ${
                  location.pathname === link.path ? 'text-blue-400' : 'text-gray-200'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Navigation - Secondary Links & Buttons */}
          <div className="hidden lg:flex items-center space-x-6">
            {secondaryLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`hover:text-blue-400 transition text-sm font-medium ${
                  location.pathname === link.path ? 'text-blue-400' : 'text-gray-200'
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            {/* Divider */}
            <div className="w-px h-6 bg-gray-700"></div>
            
            {/* Action Buttons */}
            <Link 
              to="/signup" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition shadow-md hover:shadow-lg"
            >
              Sign Up
            </Link>
            <a 
              href="https://getchatsupport.live/"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white px-4 py-2 rounded-lg text-sm font-semibold transition"
            >
              24/7 Support
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button className="lg:hidden" onClick={() => setIsOpen(!isOpen)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="lg:hidden py-4 border-t border-gray-700">
            {[...navLinks, ...secondaryLinks].map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block py-2 hover:text-blue-400 transition ${
                  location.pathname === link.path ? 'text-blue-400' : ''
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="mt-4 space-y-2 pt-4 border-t border-gray-700">
              <Link 
                to="/signup" 
                className="block w-full text-center bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-semibold transition"
                onClick={() => setIsOpen(false)}
              >
                Sign Up
              </Link>
              <a 
                href="https://getchatsupport.live/"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center border border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white px-5 py-2 rounded-lg font-semibold transition"
                onClick={() => setIsOpen(false)}
              >
                24/7 Support
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;