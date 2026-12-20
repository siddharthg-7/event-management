import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllEvents, getBookmarks } from '../services/storage';
import EventList from '../components/EventList';

function SavedEvents() {
  const [bookmarkIds, setBookmarkIds] = useState(() => getBookmarks());
  const allEvents = getAllEvents();

  const savedEvents = allEvents.filter((event) =>
    bookmarkIds.includes(event.id)
  );

  return (
    <div className="page-container">
      <h1>Saved Events (Wishlist)</h1>
      <p>
        Events you have bookmarked for quick access. Click the bookmark icon on
        any card to remove it.
      </p>

      {savedEvents.length === 0 ? (
        <div className="empty-state">
          <p>Your wishlist is empty. Bookmark events to save them here.</p>
          <Link to="/events" className="btn">
            Browse Events
          </Link>
        </div>
      ) : (
        <EventList events={savedEvents} onBookmarkChange={setBookmarkIds} />
      )}
    </div>
  );
}

export default SavedEvents;
