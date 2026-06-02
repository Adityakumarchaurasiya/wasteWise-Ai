import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  FaUtensils, 
  FaChartLine, 
  FaBrain, 
  FaChartPie, 
  FaCog, 
  FaLeaf, 
  FaBell, 
  FaSearch, 
  FaUser, 
  FaSignOutAlt,
  FaKey,
  FaBox,
  FaClipboardList,
  FaStore,
  FaFileAlt
} from 'react-icons/fa';

const Navbar = () => {
  const { user, logout } = useAuth();
  const isLoggedIn = !!user;
  const [notifications] = useState(3);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Helper to extract user initials
  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg fixed-top">
        <div className="container">
          {/* Brand Logo */}
          <Link className="navbar-brand d-flex align-items-center" to="/dashboard">
            <div className="logo-icon">
              <FaUtensils />
            </div>
            <div className="brand-text">
              WasteWise <span>AI</span>
            </div>
          </Link>

          {/* Mobile Toggle */}
          <button 
            className="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarContent"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Navbar Content */}
          <div className="collapse navbar-collapse" id="navbarContent">
            {/* Navigation Links */}
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link 
                  className={`nav-link ${location.pathname === '/dashboard' ? 'active' : ''}`} 
                  to="/dashboard"
                >
                  <FaChartLine className="me-2" /> Dashboard
                </Link>
              </li>
              <li className="nav-item">
                <Link 
                  className={`nav-link ${location.pathname === '/predictions' ? 'active' : ''}`} 
                  to="/predictions"
                >
                  <FaBrain className="me-2" /> Predictions
                </Link>
              </li>
              <li className="nav-item">
                <Link 
                  className={`nav-link ${location.pathname === '/analytics' ? 'active' : ''}`} 
                  to="/analytics"
                >
                  <FaChartPie className="me-2" /> Analytics
                </Link>
              </li>
              <li className="nav-item dropdown">
                <a 
                  className="nav-link dropdown-toggle" 
                  href="#" 
                  data-bs-toggle="dropdown"
                >
                  <FaCog className="me-2" /> Management
                </a>
                <ul className="dropdown-menu">
                  <li>
                    <Link className="dropdown-item" to="/inventory">
                      <FaBox className="me-2" /> Inventory
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/food-prep">
                      <FaClipboardList className="me-2" /> Food Preparation
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/reports">
                      <FaFileAlt className="me-2" /> Reports
                    </Link>
                  </li>
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <Link className="dropdown-item" to="/branches">
                      <FaStore className="me-2" /> Multi-Branch
                    </Link>
                  </li>
                </ul>
              </li>
              <li className="nav-item">
                <Link 
                  className={`nav-link ${location.pathname === '/sustainability' ? 'active' : ''}`} 
                  to="/sustainability"
                >
                  <FaLeaf className="me-2" /> Sustainability
                </Link>
              </li>
            </ul>

            {/* Right Side Actions */}
            {isLoggedIn ? (
              <div className="d-flex align-items-center gap-3">
                {/* Notification */}
                <div className="position-relative">
                  <FaBell className="notification-icon" />
                  {notifications > 0 && (
                    <span className="badge-icon">{notifications}</span>
                  )}
                </div>

                {/* Search */}
                <FaSearch className="search-icon" />

                {/* User Dropdown */}
                <div className="dropdown">
                  <div className="user-avatar" data-bs-toggle="dropdown">
                    <span>{getInitials(user?.name)}</span>
                  </div>
                  <ul className="dropdown-menu dropdown-menu-end">
                    <li>
                      <span className="dropdown-item-text text-muted small">
                        Hi, {user?.name || 'User'}
                      </span>
                    </li>
                    <li><hr className="dropdown-divider" /></li>
                    <li>
                      <Link className="dropdown-item" to="/profile">
                        <FaUser className="me-2" /> Profile
                      </Link>
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/change-password">
                        <FaKey className="me-2" /> Change Password
                      </Link>
                    </li>
                    <li><hr className="dropdown-divider" /></li>
                    <li>
                      <button className="dropdown-item text-danger" onClick={handleLogout}>
                        <FaSignOutAlt className="me-2" /> Logout
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
            ) : (
              <div className="d-flex gap-2">
                <button className="btn btn-outline-success" onClick={() => navigate('/login')}>
                  Login
                </button>
                <button className="btn btn-primary" onClick={() => navigate('/signup')}>
                  Sign Up Free
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Custom CSS */}
      <style>{`
        /* Color Variables */
        :root {
          --primary-color: #1a56db;
          --green-color: #10b981;
          --blue-color: #3b82f6;
          --dark-bg: #1f2937;
          --white: #ffffff;
        }

        .navbar {
          background-color: var(--dark-bg);
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          padding: 1rem 0;
          z-index: 1000;
        }

        .navbar-brand {
          font-weight: 800;
          font-size: 1.6rem;
          letter-spacing: -0.5px;
          text-decoration: none;
        }

        .logo-icon {
          background-color: var(--green-color);
          width: 38px;
          height: 38px;
          border-radius: 8px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          margin-right: 10px;
        }

        .logo-icon svg {
          color: var(--white);
          font-size: 1.1rem;
        }

        .brand-text {
          color: var(--white);
          font-weight: 700;
        }

        .brand-text span {
          color: var(--green-color);
        }

        .nav-link {
          color: rgba(255,255,255,0.85) !important;
          font-weight: 500;
          margin: 0 0.5rem;
          transition: all 0.3s ease;
        }

        .nav-link:hover {
          color: var(--green-color) !important;
        }

        .nav-link.active {
          color: var(--green-color) !important;
          font-weight: 600;
        }

        .btn-outline-success {
          border: 2px solid var(--green-color);
          color: var(--white);
          background: transparent;
          border-radius: 8px;
          padding: 8px 20px;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .btn-outline-success:hover {
          background-color: var(--green-color);
          color: var(--white);
          border-color: var(--green-color);
          transform: translateY(-1px);
        }

        .btn-primary {
          background-color: var(--primary-color);
          border: none;
          border-radius: 8px;
          padding: 8px 25px;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .btn-primary:hover {
          background-color: var(--blue-color);
          transform: translateY(-1px);
        }

        .dropdown-menu {
          background-color: var(--dark-bg);
          border: 1px solid rgba(16, 185, 129, 0.2);
          border-radius: 10px;
          margin-top: 10px;
          padding: 0.5rem 0;
        }

        .dropdown-item {
          color: rgba(255,255,255,0.85);
          padding: 10px 20px;
          transition: all 0.3s ease;
        }

        .dropdown-item:hover {
          background-color: rgba(16, 185, 129, 0.1);
          color: var(--green-color);
        }

        .dropdown-divider {
          background-color: rgba(16, 185, 129, 0.2);
        }

        .notification-icon {
          color: var(--white);
          font-size: 1.3rem;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .notification-icon:hover {
          color: var(--green-color);
        }

        .badge-icon {
          position: absolute;
          top: -8px;
          right: -8px;
          background-color: #ef4444;
          color: white;
          border-radius: 50%;
          padding: 2px 6px;
          font-size: 10px;
          font-weight: bold;
        }

        .search-icon {
          color: var(--white);
          font-size: 1.2rem;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .search-icon:hover {
          color: var(--green-color);
        }

        .user-avatar {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background-color: var(--primary-color);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: bold;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .user-avatar:hover {
          background-color: var(--blue-color);
          transform: scale(1.05);
        }

        .navbar-toggler {
          border: none;
        }

        .navbar-toggler:focus {
          box-shadow: none;
        }

        .navbar-toggler-icon {
          filter: invert(1);
        }

        @media (max-width: 768px) {
          .navbar-brand {
            font-size: 1.3rem;
          }

          .logo-icon {
            width: 32px;
            height: 32px;
          }

          .btn-outline-success,
          .btn-primary {
            margin: 5px 0;
            width: 100%;
          }
        }
      `}</style>
    </>
  );
};

export default Navbar;
