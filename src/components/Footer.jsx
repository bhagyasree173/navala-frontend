import React from 'react';
import logo from '../assets/logo.png';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 pt-8 sm:pt-10 pb-4 px-2 sm:px-0" style={{ fontFamily: 'Roboto, sans-serif' }}>
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        {/* Logo only */}
        <div className="flex flex-col items-center mb-6">
          <img src={logo} alt="Navala Logo" className=" object-contain" />
        </div>

        {/* Office Locations */}
        <div className="w-full flex flex-col md:flex-row justify-center items-start md:items-stretch gap-6 sm:gap-8 mb-4 text-center md:text-left">
          <div className="flex-1 min-w-[200px]">
            <div className="text-base sm:text-lg font-semibold text-blue-900 mb-1">USA Office</div>
            <div className="text-gray-700 text-sm sm:text-base leading-relaxed">
              27, Glen Riddle Road,<br />
              Media, PA 19063,<br />
              USA
            </div>
          </div>
          <div className="flex-1 min-w-[200px]">
            <div className="text-base sm:text-lg font-semibold text-blue-900 mb-1">South Africa Office</div>
            <div className="text-gray-700 text-sm sm:text-base leading-relaxed">
              23A, 4th Avenue,<br />
              Houghton Estates,<br />
              Johannesburg, South Africa
            </div>
          </div>
          <div className="flex-1 min-w-[200px]">
            <div className="text-base sm:text-lg font-semibold text-blue-900 mb-1">Zimbabwe Office</div>
            <div className="text-gray-700 text-sm sm:text-base leading-relaxed">
              21, Droitwich Avenue,<br />
              Mount Pleasant,<br />
              Harare, Zimbabwe
            </div>
          </div>
        </div>

        {/* Policy Links */}
        <div className="flex flex-wrap justify-center items-center gap-4 text-sm text-blue-700 mb-4">
          <Link to="/privacy" className="hover:underline">Privacy Policy</Link>
          <span className="text-gray-400">|</span>
          <Link to="/terms" className="hover:underline">Terms Of Service</Link>
          <span className="text-gray-400">|</span>
          <Link to="/cookies" className="hover:underline">Cookies</Link>
        </div>

        {/* Copyright */}
        <div className="text-xs sm:text-sm text-gray-400 mt-2">&copy; {new Date().getFullYear()} Navala Health. All rights reserved.</div>
      </div>
    </footer>
  );
};

export default Footer; 