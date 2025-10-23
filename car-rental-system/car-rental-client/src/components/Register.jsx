import { useState } from 'react';
import axios from 'axios';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [car, setCar] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [address, setAddress] = useState('');
  const [errors, setErrors] = useState({ name: '', email: '', car: '', startTime: '', endTime: '', address: '' });
  const [showModal, setShowModal] = useState(false);

  const cars = [
    'Porsche 911 Turbo', 'Lamborghini Aventador', 'Ferrari 488 GTB', 'McLaren 720S', 'Chevrolet Corvette Z06',
    'Toyota Land Cruiser', 'Jeep Wrangler', 'Range Rover Sport', 'Ford Bronco',
    'Honda Accord', 'BMW 5 Series', 'Mercedes-Benz E-Class', 'Audi A6', 'Toyota Camry'
  ];

  const validateForm = () => {
    let valid = true;
    const newErrors = { name: '', email: '', car: '', startTime: '', endTime: '', address: '' };

    if (!name) {
      newErrors.name = 'Name is required';
      valid = false;
    }
    if (!email) {
      newErrors.email = 'Email is required';
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid';
      valid = false;
    }
    if (!car) {
      newErrors.car = 'Please select a car';
      valid = false;
    }
    if (!startTime) {
      newErrors.startTime = 'Start time is required';
      valid = false;
    } else if (new Date(startTime) < new Date()) {
      newErrors.startTime = 'Start time must be in the future';
      valid = false;
    }
    if (!endTime) {
      newErrors.endTime = 'End time is required';
      valid = false;
    } else if (new Date(endTime) <= new Date(startTime)) {
      newErrors.endTime = 'End time must be after start time';
      valid = false;
    }
    if (!address) {
      newErrors.address = 'Address is required';
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setShowModal(true);
    }
  };

  const confirmBooking = async () => {
    setShowModal(false);

    try {
      await axios.post('http://localhost:5000/api/bookings', {
        name,
        email,
        car,
        startTime,
        endTime,
        address
      });

      alert(`✅ Booking confirmed for ${name} with ${car}`);
    } catch (error) {
      console.error('Booking error:', error);
      alert('❌ Booking failed. Please try again.');
    }

    setName('');
    setEmail('');
    setCar('');
    setStartTime('');
    setEndTime('');
    setAddress('');
  };

  return (
    <div id="register" className="register">
      <h2>Register to Book</h2>
      <div className="register-box">
        <label>Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
        />
        {errors.name && <p className="error">{errors.name}</p>}

        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
        />
        {errors.email && <p className="error">{errors.email}</p>}

        <label>Select Car</label>
        <select value={car} onChange={(e) => setCar(e.target.value)}>
          <option value="">Select a car</option>
          {cars.map((carName, index) => (
            <option key={index} value={carName}>{carName}</option>
          ))}
        </select>
        {errors.car && <p className="error">{errors.car}</p>}

        <label>Start Time</label>
        <input
          type="datetime-local"
          value={startTime}
          onChange={(e) => setStartTime(e.target.value)}
          min={new Date().toISOString().slice(0, 16)}
        />
        {errors.startTime && <p className="error">{errors.startTime}</p>}

        <label>End Time</label>
        <input
          type="datetime-local"
          value={endTime}
          onChange={(e) => setEndTime(e.target.value)}
          min={new Date().toISOString().slice(0, 16)}
        />
        {errors.endTime && <p className="error">{errors.endTime}</p>}

        <label>Address</label>
        <input
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Enter delivery address"
        />
        {errors.address && <p className="error">{errors.address}</p>}

        <button onClick={handleRegister}>Register</button>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Confirm Booking</h3>
            <p>
              Confirm booking for {name} with {car}<br />
              From: {new Date(startTime).toLocaleString()} to {new Date(endTime).toLocaleString()}<br />
              Address: {address}
            </p>
            <div className="modal-buttons">
              <button onClick={confirmBooking} className="modal-confirm">Yes</button>
              <button onClick={() => setShowModal(false)} className="modal-cancel">No</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Register;