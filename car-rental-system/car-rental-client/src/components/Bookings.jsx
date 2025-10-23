// Bookings.jsx
import { useEffect, useState } from 'react';
import axios from 'axios';

const Bookings = () => {
  const [bookings, setBookings] = useState([]);

  const fetchBookings = async () => {
    const res = await axios.get('http://localhost:5000/api/bookings');
    setBookings(res.data);
  };

  const cancelBooking = async (id) => {
    await axios.delete(`http://localhost:5000/api/bookings/${id}`);
    fetchBookings(); // Refresh list
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  return (
    <div className="bookings">
      <h2>Your Bookings</h2>
      {bookings.map((b) => (
        <div key={b._id} className="booking-card">
          <p><strong>Name:</strong> {b.name}</p>
          <p><strong>Car:</strong> {b.car}</p>
          <p><strong>From:</strong> {new Date(b.startTime).toLocaleString()}</p>
          <p><strong>To:</strong> {new Date(b.endTime).toLocaleString()}</p>
          <button onClick={() => cancelBooking(b._id)}>Cancel Booking</button>
        </div>
      ))}
    </div>
  );
};

export default Bookings;
