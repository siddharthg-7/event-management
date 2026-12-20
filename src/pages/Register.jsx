import { Link, useParams } from 'react-router-dom';
import { sampleEvents } from '../data/events';
import RegistrationForm from '../components/RegistrationForm';

function Register() {
  const { id } = useParams();
  const event = sampleEvents.find((item) => item.id === id);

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
      </div>

      <RegistrationForm event={event} />
    </div>
  );
}

export default Register;
