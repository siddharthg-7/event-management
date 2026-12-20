import EventCard from './EventCard';

function EventList({ events, onClearFilters, onBookmarkChange }) {
  if (!events || events.length === 0) {
    return (
      <div className="empty-state">
        <p>No matching events found.</p>
        {onClearFilters && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onClearFilters}
          >
            Clear Filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="event-list">
      {events.map((event) => (
        <EventCard
          key={event.id}
          event={event}
          onBookmarkChange={onBookmarkChange}
        />
      ))}
    </div>
  );
}

export default EventList;
