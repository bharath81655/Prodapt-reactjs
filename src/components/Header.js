import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Header() {
  const [hovered, setHovered] = useState(null);

  const styles = {
    header: {
      backgroundColor: '#1e3a8a',
      color: 'white',
      padding: '15px 30px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      fontFamily: 'Arial, sans-serif'
    },
    logo: {
      fontSize: '24px',
      fontWeight: 'bold'
    },
    nav: {
      display: 'flex',
      gap: '20px'
    },
    link: (isHovered) => ({
      color: isHovered ? '#ffcc00' : 'white',
      textDecoration: 'none',
      fontSize: '16px',
      cursor: 'pointer',
      transition: 'color 0.3s ease'
    })
  };

  return (
    <header style={styles.header}>
      <div style={styles.logo}>MyApp</div>
      <nav style={styles.nav}>
        {['Home', 'About', 'Contact'].map((label, index) => (
          <Link
            key={label}
            to={label === 'Home' ? '/' : `/${label.toLowerCase()}`}
            style={styles.link(hovered === index)}
            onMouseEnter={() => setHovered(index)}
            onMouseLeave={() => setHovered(null)}
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export default Header;


