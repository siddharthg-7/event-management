import { Link } from 'react-router-dom';
import { Calendar, MapPin, User, Users } from 'lucide-react';
import { getRegistrationCountForEvent } from '../services/storage';

function EventCard({ event }) {
  const registeredCount = getRegistrationCountForEvent(event.id);
  const isFull = registeredCount >= event.capacity;

  return (
    <article className="event-card">
      <div className="event-image-placeholder">
        <span>{event.category} Event</span>
      </div>

      <div className="event-card-body">
        <span className="event-category">{event.category}</span>
        <h3>{event.title}</h3>
        <p className="event-description">
          {event.description.length > 105
            ? `${event.description.slice(0, 105)}...`
            : event.description}
        </p>

        <div className="event-meta">
          <p>
            <Calendar size={14} /> {event.date} at {event.time}
          </p>
          <p>
            <MapPin size={14} /> {event.venue}
          </p>
          <p>
            <User size={14} /> {event.organizer}
          </p>
          <p>
            <Users size={14} /> {registeredCount} / {event.capacity} registered
          </p>
        </div>

        <div className="event-card-actions">
          <Link to={`/events/${event.id}`} className="btn">
            View Details
          </Link>
          <Link
            to={`/register/${event.id}`}
            className={`btn btn-secondary ${isFull ? 'btn-disabled' : ''}`}
          >
            {isFull ? 'Full' : 'Register'}
          </Link>
        </div>
      </div>
    </article>
  );
}

export default EventCard;
