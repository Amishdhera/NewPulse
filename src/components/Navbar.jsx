
import { Link, useLocation } from "react-router-dom";
import { FaMoon, FaSun, FaSearch, FaUser, FaNewspaper } from 'react-icons/fa';
import { useState, useEffect } from 'react';

function Navbar({ title, mode, toggleMode }) {
    const location = useLocation();
    const [isScrolled, setIsScrolled] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Check if link is active
    const isActiveLink = (path) => {
        return location.pathname === path;
    };

    // Handle search submit
    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            // Implement search functionality here
            console.log('Searching for:', searchQuery);
            // You can navigate to search results page or filter news
        }
    };

    const navClasses = `navbar navbar-expand-lg fixed-top ${
        mode 
            ? isScrolled 
                ? 'navbar-light bg-light shadow' 
                : 'navbar-light bg-light'
            : isScrolled 
                ? 'navbar-dark bg-dark shadow' 
                : 'navbar-dark bg-dark'
    }`;

    return (
        <>
            <nav 
                style={{ 
                    fontFamily: 'Poppins, sans-serif',
                    transition: 'all 0.3s ease',
                    padding: '0.8rem 0'
                }} 
                className={navClasses}
            >
                <div className="container">
                    {/* Brand Logo */}
                    <Link 
                        className="navbar-brand d-flex align-items-center fw-bold" 
                        to="/Home"
                        style={{ 
                            color: '#22c55e', 
                            fontSize: '1.5rem',
                            textDecoration: 'none'
                        }}
                    >
                        <FaNewspaper className="me-2" />
                        {title}
                    </Link>

                    {/* Mobile Toggle Button */}
                    <button 
                        className="navbar-toggler border-0" 
                        type="button" 
                        data-bs-toggle="collapse" 
                        data-bs-target="#navbarSupportedContent" 
                        aria-controls="navbarSupportedContent" 
                        aria-expanded="false" 
                        aria-label="Toggle navigation"
                    >
                        <span className={`${mode ? 'navbar-toggler-icon' : 'navbar-toggler-icon-white'}`}></span>
                    </button>

                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        {/* Navigation Links */}
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <Link 
                                    className={`nav-link position-relative px-3 mx-1 ${
                                        isActiveLink('/Home') 
                                            ? 'active fw-bold' 
                                            : ''
                                    }`}
                                    to="/Home"
                                    style={{
                                        borderRadius: '8px',
                                        transition: 'all 0.3s ease'
                                    }}
                                >
                                    Home
                                    {isActiveLink('/Home') && (
                                        <span 
                                            className="position-absolute bottom-0 start-50 translate-middle-x"
                                            style={{
                                                width: '30px',
                                                height: '3px',
                                                background: '#22c55e',
                                                borderRadius: '2px'
                                            }}
                                        ></span>
                                    )}
                                </Link>
                            </li>

                            {/* News Category Dropdown */}
                            <li className="nav-item dropdown">
                                <a 
                                    className="nav-link dropdown-toggle px-3 mx-1 position-relative" 
                                    href="#" 
                                    role="button" 
                                    data-bs-toggle="dropdown" 
                                    aria-expanded="false"
                                    style={{
                                        borderRadius: '8px',
                                        transition: 'all 0.3s ease'
                                    }}
                                >
                                    Categories
                                </a>
                                <ul className={`dropdown-menu ${mode ? '' : 'bg-dark border-light'}`}>
                                    {[
                                        { path: '/Business', name: 'Business' },
                                        { path: '/Technology', name: 'Technology' },
                                        { path: '/Health', name: 'Health' },
                                        { path: '/Sports', name: 'Sports' },
                                        { path: '/Science', name: 'Science' },
                                        { path: '/Entertainment', name: 'Entertainment' },
                                        { path: '/General', name: 'General' }
                                    ].map((category) => (
                                        <li key={category.path}>
                                            <Link 
                                                className={`dropdown-item d-flex align-items-center ${
                                                    mode ? '' : 'text-light hover-light'
                                                } ${
                                                    isActiveLink(category.path) ? 'active' : ''
                                                }`}
                                                to={category.path}
                                                style={{
                                                    transition: 'all 0.2s ease'
                                                }}
                                            >
                                                <span 
                                                    className="me-2"
                                                    style={{
                                                        width: '6px',
                                                        height: '6px',
                                                        background: '#22c55e',
                                                        borderRadius: '50%',
                                                        opacity: isActiveLink(category.path) ? 1 : 0
                                                    }}
                                                ></span>
                                                {category.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </li>

                            <li className="nav-item">
                                <Link 
                                    className={`nav-link position-relative px-3 mx-1 ${
                                        isActiveLink('/About') 
                                            ? 'active fw-bold' 
                                            : ''
                                    }`}
                                    to="/About"
                                    style={{
                                        borderRadius: '8px',
                                        transition: 'all 0.3s ease'
                                    }}
                                >
                                    About
                                    {isActiveLink('/About') && (
                                        <span 
                                            className="position-absolute bottom-0 start-50 translate-middle-x"
                                            style={{
                                                width: '30px',
                                                height: '3px',
                                                background: '#22c55e',
                                                borderRadius: '2px'
                                            }}
                                        ></span>
                                    )}
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link 
                                    className={`nav-link position-relative px-3 mx-1 ${
                                        isActiveLink('/Contact') 
                                            ? 'active fw-bold' 
                                            : ''
                                    }`}
                                    to="/Contact"
                                    style={{
                                        borderRadius: '8px',
                                        transition: 'all 0.3s ease'
                                    }}
                                >
                                    Contact
                                    {isActiveLink('/Contact') && (
                                        <span 
                                            className="position-absolute bottom-0 start-50 translate-middle-x"
                                            style={{
                                                width: '30px',
                                                height: '3px',
                                                background: '#22c55e',
                                                borderRadius: '2px'
                                            }}
                                        ></span>
                                    )}
                                </Link>
                            </li>
                        </ul>

                          {/* <form className="d-flex my-2 my-lg-0">
                            <div className="form-check form-switch">
                                 <input
                                    className="form-check-input"
                                    type="checkbox"
                                    id="flexSwitchCheckDefault"
                                    onClick={toggleMode}
                                />
                                <label className="form-check-label ms-2" htmlFor="flexSwitchCheckDefault">
                                    {mode ? <FaSun style={{ color: 'black' }} /> : <FaMoon style={{ color: 'white' }} />}
                                </label>
                            </div>
                        </form> */}
                          <form className="d-flex my-2 my-lg-0">
        <div className="form-check form-switch">
          <input
            className="form-check-input"
            type="checkbox"
            id="flexSwitchCheckDefault"
            onChange={toggleMode}  
            checked={!mode}        
          />
          <label className="form-check-label ms-2" htmlFor="flexSwitchCheckDefault">
            {mode ? <FaSun style={{ color: 'black' }} /> : <FaMoon style={{ color: 'white' }} />}
          </label>
        </div>
      </form>
                    </div>
                </div>
            </nav>

            {/* Spacer to account for fixed navbar */}
            <div style={{ height: '76px' }}></div>
        </>
    );
}

export default Navbar;