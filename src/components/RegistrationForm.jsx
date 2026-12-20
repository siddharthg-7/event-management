import { useState } from 'react';

/**
 * Student event registration form.
 * TODO (Team Member 2):
 * 1. Add client-side form validation (valid email format, required fields, roll number format).
 * 2. Connect form submission to saveRegistration() in src/services/storage.js.
 * 3. Prevent duplicate registrations for the same event.
 * 4. Display success and error feedback messages and redirect or reset form.
 */
function RegistrationForm({ event }) {
  const [formData, setFormData] = useState({
    studentName: '',
    studentEmail: '',
    rollNumber: '',
    department: '',
    yearOfStudy: '',
  });
  const [statusMessage, setStatusMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO (Team Member 2): Validate formData, check for duplicates, and persist via saveRegistration()
    console.log('TODO: Submit registration for event:', event?.id, formData);
    setStatusMessage(
      'TODO: Registration submission and LocalStorage persistence are not implemented yet.'
    );
  };

  return (
    <form className="basic-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="studentName">Student Name</label>
        <input
          id="studentName"
          name="studentName"
          type="text"
          placeholder="Enter your full name"
          value={formData.studentName}
          onChange={handleChange}
        />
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
        />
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
        />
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
        />
      </div>

      <div className="form-group">
        <label htmlFor="yearOfStudy">Year of Study</label>
        <select
          id="yearOfStudy"
          name="yearOfStudy"
          value={formData.yearOfStudy}
          onChange={handleChange}
        >
          <option value="">Select year</option>
          <option value="1st Year">1st Year</option>
          <option value="2nd Year">2nd Year</option>
          <option value="3rd Year">3rd Year</option>
          <option value="4th Year">4th Year</option>
          <option value="Postgraduate">Postgraduate</option>
        </select>
      </div>

      <button type="submit" className="btn">
        Submit Registration
      </button>

      {statusMessage && <p className="status-message">{statusMessage}</p>}
    </form>
  );
}

export default RegistrationForm;
