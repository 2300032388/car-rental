import { Link } from 'react-router-dom';

const Navbar = ({ setIsLoggedIn }) => {
  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h1>JUST CARS</h1>
        <div className="navbar-links">
          <Link to="/home">Home</Link>
          <Link to="/cars">Cars</Link>
          <Link to="/register">Register</Link>
          <Link to="/bookings">Bookings</Link> {/* 👈 New Bookings link added here */}
          <Link to="/about">About Us</Link>
          <Link to="/support">Support</Link>
          <button onClick={handleLogout} className="logout-button">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;