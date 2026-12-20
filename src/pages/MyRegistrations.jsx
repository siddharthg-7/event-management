import { useState } from 'react';
import { Link } from 'react-router-dom';
import { cancelRegistration, getRegistrations } from '../services/storage';

function MyRegistrations() {
  const [registrations, setRegistrations] = useState(() => getRegistrations());
  const [selectedRegId, setSelectedRegId] = useState(null);

  const toggleDetails = (regId) => {
    setSelectedRegId((prev) => (prev === regId ? null : regId));
  };

  const handleCancel = (regId) => {
    const updated = cancelRegistration(regId);
    setRegistrations(updated);
    if (selectedRegId === regId) {
      setSelectedRegId(null);
    }
  };

  return (
    <div className="page-container">
      <h1>My Registrations</h1>
      <p>
        View events you have registered for and check your registration status.
      </p>

      {registrations.length === 0 ? (
        <div className="empty-state">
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
                    {reg.eventDate}
                    {reg.eventTime ? ` at ${reg.eventTime}` : ''} &bull;{' '}
                    {reg.eventVenue}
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
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => handleCancel(reg.id)}
                >
                  Cancel
                </button>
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
                  {reg.registeredAt && (
                    <p>
                      <strong>Registered On:</strong>{' '}
                      {new Date(reg.registeredAt).toLocaleString()}
                    </p>
                  )}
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
