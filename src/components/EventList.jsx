import EventCard from './EventCard';

/**
 * Renders a list of events.
 * TODO (Team Member 1): Add proper empty state handling when no events match
 * the search query or selected category.
 */
function EventList({ events }) {
  if (!events || events.length === 0) {
    return (
      <p className="placeholder-note">
        No events to display. (TODO: Implement empty state UI)
      </p>
    );
  }

  return (
    <div className="event-list">
      {events.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  );
}

export default EventList;
