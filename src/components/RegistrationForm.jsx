import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  getRegistrationCountForEvent,
  saveRegistration,
} from '../services/storage';

const INITIAL_FORM = {
  studentName: '',
  studentEmail: '',
  rollNumber: '',
  department: '',
  yearOfStudy: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(data) {
  const errors = {};

  if (!data.studentName.trim() || data.studentName.trim().length < 2) {
    errors.studentName = 'Please enter your full name (at least 2 characters).';
  }
  if (!data.studentEmail.trim() || !EMAIL_REGEX.test(data.studentEmail.trim())) {
    errors.studentEmail = 'Please enter a valid email address.';
  }
  if (!data.rollNumber.trim() || data.rollNumber.trim().length < 2) {
    errors.rollNumber = 'Please enter your roll number.';
  }
  if (!data.department.trim()) {
    errors.department = 'Please enter your department.';
  }
  if (!data.yearOfStudy) {
    errors.yearOfStudy = 'Please select your year of study.';
  }

  return errors;
}

function RegistrationForm({ event, onRegistered }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState(null);

  const currentCount = getRegistrationCountForEvent(event.id);
  const isFull = currentCount >= event.capacity;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFeedback(null);

    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const result = saveRegistration(
      {
        eventId: event.id,
        eventTitle: event.title,
        eventDate: event.date,
        eventTime: event.time,
        eventVenue: event.venue,
        studentName: formData.studentName.trim(),
        studentEmail: formData.studentEmail.trim(),
        rollNumber: formData.rollNumber.trim(),
        department: formData.department.trim(),
        yearOfStudy: formData.yearOfStudy,
      },
      event.capacity
    );

    setFeedback({
      type: result.success ? 'success' : 'error',
      message: result.message,
    });

    if (result.success) {
      setFormData(INITIAL_FORM);
      setErrors({});
      if (onRegistered) onRegistered();
    }
  };

  return (
    <form className="basic-form" onSubmit={handleSubmit} noValidate>
      {isFull && (
        <div className="alert alert-error">
          This event has reached its maximum capacity ({event.capacity} seats).
        </div>
      )}

      <div className="form-group">
        <label htmlFor="studentName">Student Name</label>
        <input
          id="studentName"
          name="studentName"
          type="text"
          placeholder="Enter your full name"
          value={formData.studentName}
          onChange={handleChange}
          disabled={isFull}
        />
        {errors.studentName && (
          <span className="field-error">{errors.studentName}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="studentEmail">Student Email</label>
        <input
          id="studentEmail"
          name="studentEmail"
          type="email"
          placeholder="e.g. student@college.edu"
          value={formData.studentEmail}
          onChange={handleChange}
          disabled={isFull}
        />
        {errors.studentEmail && (
          <span className="field-error">{errors.studentEmail}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="rollNumber">Roll Number</label>
        <input
          id="rollNumber"
          name="rollNumber"
          type="text"
          placeholder="e.g. CS23B101"
          value={formData.rollNumber}
          onChange={handleChange}
          disabled={isFull}
        />
        {errors.rollNumber && (
          <span className="field-error">{errors.rollNumber}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="department">Department</label>
        <input
          id="department"
          name="department"
          type="text"
          placeholder="e.g. Computer Science"
          value={formData.department}
          onChange={handleChange}
          disabled={isFull}
        />
        {errors.department && (
          <span className="field-error">{errors.department}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="yearOfStudy">Year of Study</label>
        <select
          id="yearOfStudy"
          name="yearOfStudy"
          value={formData.yearOfStudy}
          onChange={handleChange}
          disabled={isFull}
        >
          <option value="">Select year</option>
          <option value="1st Year">1st Year</option>
          <option value="2nd Year">2nd Year</option>
          <option value="3rd Year">3rd Year</option>
          <option value="4th Year">4th Year</option>
          <option value="Postgraduate">Postgraduate</option>
        </select>
        {errors.yearOfStudy && (
          <span className="field-error">{errors.yearOfStudy}</span>
        )}
      </div>

      <button type="submit" className="btn" disabled={isFull}>
        {isFull ? 'Registration Closed' : 'Submit Registration'}
      </button>

      {feedback && (
        <div
          className={`alert ${
            feedback.type === 'success' ? 'alert-success' : 'alert-error'
          }`}
        >
          <p>{feedback.message}</p>
          {feedback.type === 'success' && (
            <Link to="/my-registrations" className="alert-link">
              Go to My Registrations &rarr;
            </Link>
          )}
        </div>
      )}
    </form>
  );
}

export default RegistrationForm;
