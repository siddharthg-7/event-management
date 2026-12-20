import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  getEventById,
  getRegistrationCountForEvent,
} from '../services/storage';
import RegistrationForm from '../components/RegistrationForm';

function Register() {
  const { id } = useParams();
  const event = getEventById(id);
  const [, setRefreshTick] = useState(0);

  if (!event) {
    return (
      <div className="page-container">
        <h1>Event Not Found</h1>
        <p>Cannot register because the requested event does not exist.</p>
        <Link to="/events" className="btn">
          Browse Events
        </Link>
      </div>
    );
  }

  const registeredCount = getRegistrationCountForEvent(event.id);
  const seatsLeft = Math.max(0, event.capacity - registeredCount);

  return (
    <div className="page-container">
      <Link to={`/events/${event.id}`} className="back-link">
        &larr; Back to Event Details
      </Link>

      <h1>Event Registration</h1>
      <div className="event-summary-box">
        <h2>{event.title}</h2>
        <p>
          {event.date} at {event.time} &bull; {event.venue}
        </p>
        <p className="seats-info">
          Seats available: {seatsLeft} of {event.capacity}
        </p>
      </div>

      <RegistrationForm
        event={event}
        onRegistered={() => setRefreshTick((t) => t + 1)}
      />
    </div>
  );
}

export default Register;
