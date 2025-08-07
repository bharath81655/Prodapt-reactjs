function Footer() {
  const footerStyle = {
    backgroundColor: '#2c3e50',
    color: 'white',
    textAlign: 'center',
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
    marginTop: 'auto',
    fontSize: '14px'
  };

  const linkStyle = {
    color: '#1abc9c',
    textDecoration: 'none',
    margin: '0 10px',
    fontWeight: 'bold'
  };

  return (
    <div style={footerStyle}>
      <p>&copy; {new Date().getFullYear()} Your Company. All rights reserved.</p>
      <p>
        <a href="/contactus" style={linkStyle}>Contact</a> | 
        <a href="/about" style={linkStyle}>About</a> | 
        <a href="/privacy" style={linkStyle}>Privacy Policy</a>
      </p>
    </div>
  );
}

export default Footer;
