import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login.jsx';
import Navbar from './components/Navbar.jsx';
import Home from './components/Home.jsx';
import Cars from './components/Cars.jsx';
import Register from './components/Register.jsx';
import AboutUs from './components/AboutUs.jsx';
import Support from './components/Support.jsx';
import Bookings from './components/Bookings.jsx'; // 👈 Import the Bookings component
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Router>
      <div>
        {isLoggedIn ? (
          <>
            <Navbar setIsLoggedIn={setIsLoggedIn} />
            <Routes>
              <Route path="/home" element={<Home />} />
              <Route path="/cars" element={<Cars />} />
              <Route path="/register" element={<Register />} />
              <Route path="/bookings" element={<Bookings />} /> {/* 👈 Bookings route added */}
              <Route path="/about" element={<AboutUs />} />
              <Route path="/support" element={<Support />} />
              <Route path="*" element={<Navigate to="/home" />} />
            </Routes>
          </>
        ) : (
          <Login onLogin={setIsLoggedIn} />
        )}
      </div>
    </Router>
  );
}

export default App;