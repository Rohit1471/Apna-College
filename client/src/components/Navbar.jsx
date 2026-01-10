import React, { useContext } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const linkClass = ({ isActive }) =>
    isActive
      ? "text-indigo-600 font-semibold transition-colors duration-200"
      : "text-gray-600 hover:text-indigo-500 transition-colors duration-200";

  return (
    <nav className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-black tracking-tighter text-indigo-600 hover:opacity-90 transition-opacity">
              DSA SHEET
            </Link>
          </div>
          <div className="flex items-center space-x-6">
            {user ? (
              <>
                <NavLink to="/" className={linkClass}>Dashboard</NavLink>
                <div className="h-6 w-px bg-gray-200"></div>
                <div className="flex items-center space-x-3">
                  <span className="text-sm font-medium text-gray-700 bg-gray-50 px-3 py-1 rounded-full">
                    {user.name}
                  </span>
                  <button
                    onClick={handleLogout}
                    className="text-sm font-medium text-red-500 hover:text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-all"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <NavLink to="/login" className={linkClass}>Login</NavLink>
                <NavLink
                  to="/register"
                  className={({ isActive }) =>
                    `px-5 py-2.5 rounded-xl font-semibold transition-all duration-200 shadow-sm hover:shadow-md ${isActive
                      ? "bg-indigo-700 text-white"
                      : "bg-indigo-600 text-white hover:bg-indigo-700"
                    }`
                  }
                >
                  Sign Up
                </NavLink>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
