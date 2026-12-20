import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Calendar, MapPin, User, Users } from 'lucide-react';
import {
  getRegistrationCountForEvent,
  isBookmarked,
  toggleBookmark,
} from '../services/storage';
import CountdownTimer from './CountdownTimer';

function EventCard({ event, onBookmarkChange }) {
  const [bookmarked, setBookmarked] = useState(() => isBookmarked(event.id));
  const registeredCount = getRegistrationCountForEvent(event.id);
  const isFull = registeredCount >= event.capacity;

  const handleToggleBookmark = () => {
    const updated = toggleBookmark(event.id);
    const nextState = updated.includes(event.id);
    setBookmarked(nextState);
    if (onBookmarkChange) {
      onBookmarkChange(updated);
    }
  };

  return (
    <article className="event-card">
      <div className="event-image-placeholder">
        <span>{event.category} Event</span>
        <button
          type="button"
          className={`bookmark-btn ${bookmarked ? 'bookmark-btn-active' : ''}`}
          onClick={handleToggleBookmark}
          aria-label={bookmarked ? 'Remove from wishlist' : 'Save to wishlist'}
          title={bookmarked ? 'Remove from wishlist' : 'Save to wishlist'}
        >
          <Bookmark size={16} fill={bookmarked ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="event-card-body">
        <div className="event-card-badges">
          <span className="event-category">{event.category}</span>
          <CountdownTimer date={event.date} time={event.time} compact />
        </div>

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
