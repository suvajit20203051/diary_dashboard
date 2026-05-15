import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const parseUser = () => {
    try {
      return JSON.parse(localStorage.getItem('user')) || null;
    } catch {
      return null;
    }
  };

  const user = parseUser();
  const isAuthenticated = Boolean(localStorage.getItem('token'));

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(217, 119, 6, 0.1);
          transition: all 0.3s ease;
        }

        .navbar.scrolled {
          background: rgba(255, 255, 255, 0.98);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
        }

        .nav-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 70px;
        }

        .nav-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          text-decoration: none;
          color: #1a0800;
          font-weight: 700;
          font-size: 1.25rem;
        }

        .nav-logo-icon {
          width: 40px;
          height: 40px;
          background: linear-gradient(135deg, #f59e0b, #d97706);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.2rem;
        }

        .nav-logo-text {
          font-family: 'Playfair Display', serif;
          font-weight: 700;
        }

        .nav-menu {
          display: flex;
          align-items: center;
          gap: 2rem;
        }

        .nav-link {
          color: #1a0800;
          text-decoration: none;
          font-weight: 500;
          font-size: 0.95rem;
          transition: color 0.2s ease;
          position: relative;
        }

        .nav-link:hover {
          color: #d97706;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 0;
          height: 2px;
          background: #d97706;
          transition: width 0.3s ease;
        }

        .nav-link:hover::after {
          width: 100%;
        }

        .nav-auth {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .btn-login {
          padding: 0.5rem 1.25rem;
          background: transparent;
          border: 1.5px solid #d97706;
          color: #d97706;
          border-radius: 25px;
          font-weight: 600;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.2s ease;
          text-decoration: none;
          display: inline-block;
        }

        .btn-login:hover {
          background: #d97706;
          color: white;
        }

        .btn-signup {
          padding: 0.5rem 1.25rem;
          background: linear-gradient(135deg, #f59e0b, #d97706);
          color: white;
          border: none;
          border-radius: 25px;
          font-weight: 600;
          font-size: 0.9rem;
          cursor: pointer;
          transition: transform 0.2s ease;
          text-decoration: none;
          display: inline-block;
        }

        .btn-signup:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(245, 158, 11, 0.3);
        }

        .user-menu {
          position: relative;
        }

        .user-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          background: transparent;
          border: 1px solid #e5e7eb;
          border-radius: 25px;
          cursor: pointer;
          font-size: 0.9rem;
          color: #1a0800;
          transition: all 0.2s ease;
        }

        .user-btn:hover {
          border-color: #d97706;
          background: #fef3c7;
        }

        .user-avatar {
          width: 32px;
          height: 32px;
          background: linear-gradient(135deg, #f59e0b, #d97706);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 600;
          font-size: 0.8rem;
        }

        .dropdown {
          position: absolute;
          top: 100%;
          right: 0;
          margin-top: 0.5rem;
          background: white;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
          min-width: 200px;
          opacity: 0;
          visibility: hidden;
          transform: translateY(-10px);
          transition: all 0.2s ease;
        }

        .user-menu.open .dropdown {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }

        .dropdown-item {
          display: block;
          padding: 0.75rem 1rem;
          color: #1a0800;
          text-decoration: none;
          font-size: 0.9rem;
          transition: background 0.2s ease;
          border-bottom: 1px solid #f3f4f6;
        }

        .dropdown-item:hover {
          background: #fef3c7;
          color: #d97706;
        }

        .dropdown-item:last-child {
          border-bottom: none;
          color: #dc2626;
        }

        .dropdown-item:last-child:hover {
          background: #fef2f2;
          color: #dc2626;
        }

        .nav-toggle {
          display: none;
          flex-direction: column;
          gap: 4px;
          cursor: pointer;
          padding: 0.5rem;
        }

        .nav-toggle span {
          width: 24px;
          height: 2px;
          background: #1a0800;
          transition: all 0.3s ease;
          transform-origin: center;
        }

        .nav-toggle.open span:nth-child(1) {
          transform: rotate(45deg) translate(5px, 5px);
        }

        .nav-toggle.open span:nth-child(2) {
          opacity: 0;
        }

        .nav-toggle.open span:nth-child(3) {
          transform: rotate(-45deg) translate(7px, -6px);
        }

        @media (max-width: 768px) {
          .nav-container {
            padding: 0 1rem;
          }

          .nav-menu {
            position: fixed;
            top: 70px;
            left: 0;
            right: 0;
            background: white;
            flex-direction: column;
            gap: 0;
            padding: 1rem 0;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
            transform: translateY(-100%);
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
          }

          .nav-menu.open {
            transform: translateY(0);
            opacity: 1;
            visibility: visible;
          }

          .nav-link {
            padding: 1rem 2rem;
            width: 100%;
            text-align: left;
            border-bottom: 1px solid #f3f4f6;
          }

          .nav-link::after {
            display: none;
          }

          .nav-auth {
            flex-direction: column;
            gap: 0.5rem;
            padding: 1rem 2rem;
            border-top: 1px solid #f3f4f6;
          }

          .btn-login,
          .btn-signup {
            text-align: center;
          }

          .nav-toggle {
            display: flex;
          }
        }
      `}</style>

      <nav className="navbar">
        <div className="nav-container">
          <Link to="/" className="nav-logo">
            <div className="nav-logo-icon">🥛</div>
            <span className="nav-logo-text">PureMilk</span>
          </Link>

          <div className={`nav-menu ${isOpen ? 'open' : ''}`}>
            <Link to="/" className="nav-link" onClick={() => setIsOpen(false)}>
              Home
            </Link>
            <a href="#products" className="nav-link" onClick={() => setIsOpen(false)}>
              Products
            </a>
            <a href="#story" className="nav-link" onClick={() => setIsOpen(false)}>
              Our Story
            </a>
            <a href="#health" className="nav-link" onClick={() => setIsOpen(false)}>
              Health
            </a>
            <a href="#breeds" className="nav-link" onClick={() => setIsOpen(false)}>
              Breeds
            </a>

            <div className="nav-auth">
              {isAuthenticated ? (
                <div className="user-menu">
                  <button
                    className="user-btn"
                    onClick={() => setIsOpen(!isOpen)}
                  >
                    <div className="user-avatar">
                      {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                    </div>
                    <span>{user?.name || 'User'}</span>
                  </button>
                  <div className="dropdown">
                    <Link
                      to="/customer/dashboard"
                      className="dropdown-item"
                      onClick={() => setIsOpen(false)}
                    >
                      Dashboard
                    </Link>
                    <Link
                      to="/customer/profile"
                      className="dropdown-item"
                      onClick={() => setIsOpen(false)}
                    >
                      Profile
                    </Link>
                    <Link
                      to="/customer/bills"
                      className="dropdown-item"
                      onClick={() => setIsOpen(false)}
                    >
                      Bills
                    </Link>
                    <button
                      className="dropdown-item"
                      onClick={() => {
                        handleLogout();
                        setIsOpen(false);
                      }}
                    >
                      Logout
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <Link to="/login" className="btn-login" onClick={() => setIsOpen(false)}>
                    Login
                  </Link>
                  <Link to="/signup" className="btn-signup" onClick={() => setIsOpen(false)}>
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>

          <button
            className={`nav-toggle ${isOpen ? 'open' : ''}`}
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>
    </>
  );
}
