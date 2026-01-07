import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart } from 'react-icons/fa';

const Navbar = () => {
  const [hoveredLink, setHoveredLink] = useState(null);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/products', label: 'Products' },
    { to: '/contact', label: 'Contact' },
    { to: '/login', label: 'Login' },
    { to: '/register', label: 'Register' },
  ];

  return (
    <div
      style={{
        height: '70px',
        backgroundColor: '#ff2025',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 40px',
        boxShadow: '0 2px 6px rgba(0, 0, 0, 0.15)',
        fontFamily: 'Arial, sans-serif',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
      }}
    >
      {/* Logo */}
      <Link
        to="/"
        style={{
          display: 'flex',
          alignItems: 'center',
          textDecoration: 'none',
          color: '#000', // Changed to black
          fontWeight: 'bold',
          fontSize: '20px',
        }}
      >
       
        <span>Shoppy</span>
      </Link>

      {/* Nav Links */}
      <div style={{ display: 'flex', gap: '25px', alignItems: 'center' }}>
        {navLinks.map((link, index) => (
          <Link
            key={index}
            to={link.to}
            style={{
              textDecoration: 'none',
              color: hoveredLink === index ? '#ff2025' : '#000', // Changed to black
              backgroundColor: hoveredLink === index ? '#fff' : 'transparent',
              padding: '8px 16px',
              borderRadius: '8px',
              fontWeight: '500',
              letterSpacing: '0.5px',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={() => setHoveredLink(index)}
            onMouseLeave={() => setHoveredLink(null)}
          >
            {link.label}
          </Link>
        ))}

        {/* Cart Icon */}
        <Link
          to="/cart"
          style={{
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
          }}
          onMouseEnter={() => setHoveredLink('cart')}
          onMouseLeave={() => setHoveredLink(null)}
        >
          <FaShoppingCart
            style={{
              fontSize: '22px',
              color: hoveredLink === 'cart' ? '#ff2025' : '#000', // Changed to black
              backgroundColor: hoveredLink === 'cart' ? '#fff' : 'transparent',
              padding: '6px',
              borderRadius: '6px',
              transition: 'all 0.3s ease',
            }}
          />
        </Link>
      </div>
    </div>
  );
};

export default Navbar;