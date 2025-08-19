import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useNotifications } from '../contexts/NotificationContext';
import logo from '../assets/logo.png';
import { FiBell, FiUser, FiEdit, FiLogOut, FiChevronDown, FiSettings, FiInfo, FiCheckCircle, FiAlertTriangle, FiXCircle, FiMenu, FiX } from 'react-icons/fi';
import { API_BASE_URL } from '../apiRoutes';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const notifRef = useRef(null);
  const { notifications, markAsRead } = useNotifications();
  const unreadCount = notifications.filter(n => !n.read).length;

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setIsNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-2 sm:px-4">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-3">
              <img src={logo} alt="Navala Logo" className="object-contain h-13 w-[9rem] sm:w-[11rem]" />
            </Link>
            {/* Desktop Menu */}
            <div className="hidden md:ml-6 md:flex md:space-x-8 ml-4">
              <Link to="/dashboard" className="inline-flex items-center px-1 pt-1 text-base font-semibold text-gray-900">Dashboard</Link>
              <Link to="/appointments" className="inline-flex items-center px-1 pt-1 text-base font-medium text-gray-500 hover:text-gray-900">Appointments</Link>
              <Link to="/medical-records" className="inline-flex items-center px-1 pt-1 text-base font-medium text-gray-500 hover:text-gray-900">Medical Records</Link>
              <Link to="/providers" className="inline-flex items-center px-1 pt-1 text-base font-medium text-gray-500 hover:text-gray-900">Providers</Link>
              <Link to="/consent" className="inline-flex items-center px-1 pt-1 text-base font-medium text-gray-500 hover:text-gray-900">Consent</Link>
              <Link to="/assessment" className="inline-flex items-center px-1 pt-1 text-base font-medium text-gray-500 hover:text-gray-900">Assessment</Link>
            </div>
          </div>
          <div className="flex items-center space-x-4 md:space-x-6">
            {/* Hamburger for mobile */}
            <button
              className="md:hidden p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500"
              aria-label="Open main menu"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <FiX className="h-7 w-7 text-gray-700" /> : <FiMenu className="h-7 w-7 text-gray-700" />}
            </button>
            {/* Notification Bell */}
            <div className="relative" ref={notifRef}>
              <button className="relative p-2 rounded-full bg-white hover:bg-gray-100 focus:outline-none" aria-label="Notifications" onClick={() => setIsNotifOpen(!isNotifOpen)}>
                <FiBell className="h-6 w-6 text-gray-700" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full px-1.5">{unreadCount}</span>
                )}
              </button>
              {isNotifOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-50">
                  <div className="py-2 max-h-80 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="px-4 py-2 text-gray-500">No notifications</div>
                    ) : (
                      notifications.slice(0, 8).map((n, idx) => {
                        let icon, color, border;
                        switch (n.type) {
                          case 'success':
                            icon = <FiCheckCircle className="text-green-500 mr-2" />;
                            color = 'text-green-700';
                            border = 'border-green-200';
                            break;
                          case 'warning':
                            icon = <FiAlertTriangle className="text-yellow-500 mr-2" />;
                            color = 'text-yellow-700';
                            border = 'border-yellow-200';
                            break;
                          case 'error':
                            icon = <FiXCircle className="text-red-500 mr-2" />;
                            color = 'text-red-700';
                            border = 'border-red-200';
                            break;
                          default:
                            icon = <FiInfo className="text-blue-500 mr-2" />;
                            color = 'text-blue-700';
                            border = 'border-blue-200';
                        }
                        // Add mb-2 except for the last notification
                        const marginClass = idx !== notifications.slice(0, 8).length - 1 ? 'mb-2' : '';
                        return (
                          <div
                            key={n.id}
                            className={`flex items-start gap-2 px-4 py-3 text-sm rounded-lg cursor-pointer transition-all duration-150 ${marginClass} ${n.read ? 'bg-gray-50 text-gray-400' : `bg-white ${color} border-l-4 ${border} shadow-sm`} hover:bg-blue-50`}
                            onClick={() => markAsRead(n.id)}
                          >
                            {icon}
                            <div className="flex-1">
                              <div className="font-medium">{n.message}</div>
                              <span className="block text-xs text-gray-400 mt-0.5">{new Date(n.createdAt).toLocaleString()}</span>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              )}
            </div>
            
            {/* Profile Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center space-x-2 px-2 py-2 rounded-md hover:bg-gray-100 focus:outline-none"
                aria-label="User menu"
              >
                <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white">
                  {user && user.profileImage ? (
                    <img
                      src={user.profileImage.startsWith('/uploads/') ? `${API_BASE_URL}${user.profileImage}` : user.profileImage}
                      alt="Profile"
                      className="w-8 h-8 rounded-full object-cover"
                    />
                  ) : (
                    <span>{user?.firstName?.[0]?.toUpperCase()}</span>
                  )}
                </div>
                <span className="hidden sm:block text-sm font-medium text-gray-700">
                  {user?.firstName} {user?.lastName}
                </span>
                <FiChevronDown className={`h-4 w-4 text-gray-500 transition-transform ${isDropdownOpen ? 'transform rotate-180' : ''}`} />
              </button>

              {/* Dropdown Menu */}
              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-50">
                  <div className="py-1" role="menu" aria-orientation="vertical">
                    <Link
                      to="/profile"
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      role="menuitem"
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      <FiUser className="mr-3 h-5 w-5 text-gray-400" />
                      View Profile
                    </Link>
       
                    <Link
                      to="/profile/settings"
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      role="menuitem"
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      <FiSettings className="mr-3 h-5 w-5 text-gray-400" />
                      Settings
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      role="menuitem"
                    >
                      <FiLogOut className="mr-3 h-5 w-5 text-gray-400" />
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      {/* Mobile menu */}
      <div className={`md:hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white shadow-md rounded-b-lg">
          <Link
            to="/dashboard"
            className="block px-3 py-2 rounded-md text-base font-semibold text-gray-900 hover:bg-gray-100"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Dashboard
          </Link>
          <Link
            to="/appointments"
            className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Appointments
          </Link>
          <Link
            to="/medical-records"
            className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Medical Records
          </Link>
          <Link
            to="/providers"
            className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Providers
          </Link>
          <Link
            to="/consent"
            className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Consent
          </Link>
          <Link
            to="/assessment"
            className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Assessment
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar; 