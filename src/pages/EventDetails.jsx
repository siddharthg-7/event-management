import { Link, useParams } from 'react-router-dom';
import { Calendar, Clock, MapPin, User, Users, Tag } from 'lucide-react';
import {
  getEventById,
  getRegistrationCountForEvent,
} from '../services/storage';

function EventDetails() {
  const { id } = useParams();
  const event = getEventById(id);

  if (!event) {
    return (
      <div className="page-container">
        <div className="empty-state">
          <h1>Event Not Found</h1>
          <p>Could not find an event with ID: {id}</p>
          <Link to="/events" className="btn">
            Back to Browse Events
          </Link>
        </div>
      </div>
    );
  }

  const registeredCount = getRegistrationCountForEvent(event.id);
  const seatsLeft = Math.max(0, event.capacity - registeredCount);
  const isFull = seatsLeft === 0;

  return (
    <div className="page-container">
      <Link to="/events" className="back-link">
        &larr; Back to Events
      </Link>

      <div className="details-card">
        <span className="event-category">
          <Tag size={14} /> {event.category}
        </span>
        <h1>{event.title}</h1>

        <p className="details-description">{event.description}</p>

        <div className="details-info">
          <p>
            <Calendar size={16} /> <strong>Date:</strong> {event.date}
          </p>
          <p>
            <Clock size={16} /> <strong>Time:</strong> {event.time}
          </p>
          <p>
            <MapPin size={16} /> <strong>Venue:</strong> {event.venue}
          </p>
          <p>
            <User size={16} /> <strong>Organizer:</strong> {event.organizer}
          </p>
          <p>
            <Users size={16} /> <strong>Registration Info:</strong>{' '}
            {registeredCount} / {event.capacity} seats filled ({seatsLeft}{' '}
            remaining)
          </p>
        </div>

        <div className="details-actions">
          {isFull ? (
            <span className="btn btn-disabled">Event Full</span>
          ) : (
            <Link to={`/register/${event.id}`} className="btn">
              Register for this Event
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default EventDetails;
