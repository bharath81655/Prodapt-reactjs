import { useEffect, useState } from "react";

function Galary() {
  const [images, setImages] = useState([]);

  // API fetch on component mount
  useEffect(() => {
    // Example: Generate random images using Lorem Picsum
    const fetchedImages = Array.from({ length: 6 }).map(
      (_, i) => `https://picsum.photos/seed/gallery${i}/600/400`
    );
    setImages(fetchedImages);
  }, []);

  const containerStyle = {
    padding: '30px',
    backgroundColor: '#f0f0f0',
    minHeight: '100vh',
    fontFamily: 'Arial, sans-serif'
  };

  const titleStyle = {
    textAlign: 'center',
    marginBottom: '30px',
    color: '#333',
    fontSize: '28px'
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    maxWidth: '1000px',
    margin: '0 auto'
  };

  const imageStyle = {
    width: '100%',
    borderRadius: '10px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
    transition: 'transform 0.3s',
  };

  const handleMouseOver = (e) => {
    e.target.style.transform = 'scale(1.05)';
  };

  const handleMouseOut = (e) => {
    e.target.style.transform = 'scale(1)';
  };

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Live Image Gallery</h1>
      <div style={gridStyle}>
        {images.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`Gallery ${index + 1}`}
            style={imageStyle}
            onMouseOver={handleMouseOver}
            onMouseOut={handleMouseOut}
          />
        ))}
      </div>
    </div>
  );
}

export default Galary;
