import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home" id="home">
      <div className="hero-section">
        <div className="hero-content">
          <h1>Welcome to Car Rental System</h1>
          <p>Find the perfect car for your journey with ease and style!</p>
          <Link to="/cars">
            <button className="cta-button">Explore Cars</button>
          </Link>
        </div>
      </div>
      <div className="container home-info">
        <h2>Why Choose Us?</h2>
        <div className="features">
          <div className="feature">
            <img src="https://imgs.search.brave.com/gNgvXxhcbUPG_-c5Pb230HSGc79p2biE8hcBaNWYGGQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9oaXBz/LmhlYXJzdGFwcHMu/Y29tL2htZy1wcm9k/L2ltYWdlcy9yb2Ew/OTAxMTlmZWEtYzhj/b3J2ZXR0ZS00LTE1/Njg0ODMzMjUuanBn/P2Nyb3A9MXh3OjF4/aDtjZW50ZXIsdG9w/JnJlc2l6ZT05ODA6/Kg" alt="Wide Selection" />
            <h3>Wide Selection</h3>
            <p>Choose from a variety of cars to match your needs.</p>
          </div>
          <div className="feature">
            <img src="https://www.blueoceanacademy.com/wp-content/uploads/2023/03/value-for-money-blue-ocean-academy.png" alt="Affordable Rates" />
            <h3>Affordable Rates</h3>
            <p>Competitive pricing with no hidden fees.</p>
          </div>
          <div className="feature">
            <img src="https://jugnoo.io/wp-content/uploads/2021/12/Car-Rental-Management-System-fi.jpg" alt="Easy Booking" />
            <h3>Easy Booking</h3>
            <p>Book your car in just a few clicks.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;