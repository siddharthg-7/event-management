import { Link } from 'react-router-dom';
import { Calendar, MapPin, User } from 'lucide-react';

/**
 * Displays a single event summary card.
 * TODO (Team Member 1): Improve card layout, add category badge styling,
 * dynamic registration count indicator, and responsive card grid support.
 */
function EventCard({ event }) {
  return (
    <div className="event-card">
      <div className="event-image-placeholder">
        <span>{event.category} Event</span>
      </div>

      <div className="event-card-body">
        <span className="event-category">{event.category}</span>
        <h3>{event.title}</h3>
        <p className="event-description">
          {event.description.length > 100
            ? `${event.description.slice(0, 100)}...`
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
        </div>

        <div className="event-card-actions">
          <Link to={`/events/${event.id}`} className="btn">
            View Details
          </Link>
          <Link to={`/register/${event.id}`} className="btn btn-secondary">
            Register
          </Link>
        </div>
      </div>
    </div>
  );
}

export default EventCard;
