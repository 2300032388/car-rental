import { useState } from 'react';
import axios from 'axios';

const Support = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [feedback, setFeedback] = useState('');
  const [feedbackError, setFeedbackError] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleFeedbackSubmit = async () => {
    if (!feedback.trim()) {
      setFeedbackError('Feedback cannot be empty');
      return;
    }

    try {
      setFeedbackError('');

      await axios.post('http://localhost:5000/api/support', {
        name: name || 'Anonymous User',
        email: email || 'anonymous@user.com',
        message: feedback,
      });

      setShowConfirmation(true);
      setName('');
      setEmail('');
      setFeedback('');
    } catch (error) {
      console.error('Error submitting feedback:', error);
      setFeedbackError('Failed to submit feedback. Try again later.');
    }
  };

  return (
    <div id="support" className="support">
      <h2>Support</h2>
      <div className="support-container">
        <div className="feedback-section">
          <h3>Submit Your Feedback</h3>
          <p>We value your feedback! Let us know how we can improve.</p>

          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <textarea
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="Enter your feedback here..."
            rows="5"
          />
          {feedbackError && <p className="error">{feedbackError}</p>}
          <button onClick={handleFeedbackSubmit}>Submit Feedback</button>
        </div>

        <div className="contact-section">
          <h3>Contact Us</h3>
          <p>If you need assistance, reach out to us!</p>
          <p><strong>Email:</strong> support@carrental.com</p>
          <p><strong>Phone:</strong> +91 9347454902</p>
          <p><strong>Hours:</strong> Mon-Sat, 9:00 AM - 6:00 PM</p>
        </div>
      </div>

      {showConfirmation && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Thank You!</h3>
            <p>Your feedback has been submitted successfully.</p>
            <button onClick={() => setShowConfirmation(false)} className="modal-confirm">
              Close
            </button>
          </div>
        </div>
      )}

      {/* 🔥 Style section to make things look awesome */}
      <style>{`
        .support input[type="text"],
        .support input[type="email"],
        .support textarea {
          background-color: #1e1e1e;
          color: #ffffff;
          border: 1px solid #ff0000;
          padding: 10px;
          margin-bottom: 10px;
          border-radius: 8px;
          width: 100%;
          box-sizing: border-box;
          font-size: 16px;
        }

        .support input::placeholder,
        .support textarea::placeholder {
          color: #bbbbbb;
        }

        .support textarea {
          resize: none;
        }

        .support button {
          background-color: #ff0000;
          color: #fff;
          border: none;
          padding: 10px 20px;
          border-radius: 6px;
          cursor: pointer;
          font-size: 16px;
          transition: background-color 0.3s ease;
        }

        .support button:hover {
          background-color: #cc0000;
        }

        .modal-overlay {
          position: fixed;
          top: 0; left: 0;
          width: 100%; height: 100%;
          background: rgba(0, 0, 0, 0.6);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
        }

        .modal {
          background: #1e1e1e;
          color: white;
          padding: 30px;
          border-radius: 10px;
          box-shadow: 0 0 10px #ff0000;
          text-align: center;
          max-width: 400px;
        }

        .modal-confirm {
          margin-top: 20px;
          background-color: #ff0000;
          color: white;
          padding: 8px 16px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
        }

        .modal-confirm:hover {
          background-color: #cc0000;
        }
      `}</style>
    </div>
  );
};

export default Support;
