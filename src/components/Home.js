import React from 'react';

function Home() {
  const linkStyle = {
    margin: '0 15px',
    textDecoration: 'none',
    color: '#333',
    padding: '8px 12px',
    borderRadius: '5px',
    transition: 'background-color 0.3s ease'
  };

  // Mouseover handler to change background color
  const handleMouseOver = (e) => {
    e.target.style.backgroundColor = '#e0e0e0';
  };

  // Mouseout handler to reset background color
  const handleMouseOut = (e) => {
    e.target.style.backgroundColor = 'transparent';
  };

  return (
    <div>
      <nav style={{
        padding: '20px',
        backgroundColor: '#f5f5f5',
        textAlign: 'center'
      }}>
        <a href="/contactus"
          style={linkStyle}
          onMouseOver={handleMouseOver}
          onMouseOut={handleMouseOut}
        >
          Contact Us
        </a>
        <a href="/signup"
          style={linkStyle}
          onMouseOver={handleMouseOver}
          onMouseOut={handleMouseOut}
        >
          Sign Up
        </a>
        <a href="/login"
          style={linkStyle}
          onMouseOver={handleMouseOver}
          onMouseOut={handleMouseOut}
        >
          Login
        </a>
        <a href="/galary"
          style={linkStyle}
          onMouseOver={handleMouseOver}
          onMouseOut={handleMouseOut}
        >
          Galary
        </a>
        <a href="/dsashboard"
          style={linkStyle}
          onMouseOver={handleMouseOver}
          onMouseOut={handleMouseOut}
        >
          Dashboard
        </a>
      </nav>
    </div>
  );
}

export default Home;

