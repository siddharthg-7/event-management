import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getRegistrations } from '../services/storage';

/**
 * Displays the student's registered events.
 * TODO (Team Member 2):
 * 1. Load persisted registrations from localStorage via getRegistrations().
 * 2. Implement a proper empty state when the student has no registrations.
 * 3. Add ability to cancel/remove a registration if needed.
 */
function MyRegistrations() {
  const registrations = getRegistrations();
  const [selectedRegId, setSelectedRegId] = useState(null);

  const toggleDetails = (regId) => {
    setSelectedRegId((prev) => (prev === regId ? null : regId));
  };

  return (
    <div className="page-container">
      <h1>My Registrations</h1>
      <p>
        View events you have registered for and check your registration status.
      </p>

      {registrations.length === 0 ? (
        <div className="placeholder-note">
          <p>You have not registered for any events yet.</p>
          <Link to="/events" className="btn">
            Browse Events
          </Link>
        </div>
      ) : (
        <div className="registration-list">
          {registrations.map((reg) => (
            <div key={reg.id} className="registration-card">
              <div className="registration-card-header">
                <div>
                  <h3>{reg.eventTitle}</h3>
                  <p>
                    {reg.eventDate} &bull; {reg.eventVenue}
                  </p>
                </div>
                <span className="status-badge">{reg.status}</span>
              </div>

              <div className="registration-card-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => toggleDetails(reg.id)}
                >
                  {selectedRegId === reg.id ? 'Hide Details' : 'View Details'}
                </button>
                <Link to={`/events/${reg.eventId}`} className="btn">
                  View Event
                </Link>
              </div>

              {selectedRegId === reg.id && (
                <div className="registration-details">
                  <p>
                    <strong>Student Name:</strong> {reg.studentName}
                  </p>
                  <p>
                    <strong>Email:</strong> {reg.studentEmail}
                  </p>
                  <p>
                    <strong>Roll Number:</strong> {reg.rollNumber}
                  </p>
                  <p>
                    <strong>Department:</strong> {reg.department}
                  </p>
                  <p>
                    <strong>Year of Study:</strong> {reg.yearOfStudy}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyRegistrations;
