import React from 'react';
import Footer from './Footer';
import bgImage from '../assets/bg1.jpg';

const AuthLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <div 
        className="flex-grow flex items-center justify-center bg-cover bg-no-repeat relative"
        style={{
          backgroundImage: `url(${bgImage})`,
     
          backgroundSize: 'cover',
          backgroundPosition: 'left center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 " ></div>
        {/* Content */}
        <div className="relative z-10 w-full max-w-md px-4 py-8">
          {children}
        </div>
        {/* Responsive style for mobile */}
        <style>{`
          @media (max-width: 768px) {
            .auth-bg {
              background-position: center center !important;
            }
            .auth-overlay {
              opacity: 0.85 !important;
            }
          }
        `}</style>
      </div>
      <Footer />
    </div>
  );
};

export default AuthLayout; 