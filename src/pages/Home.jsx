import { Link } from 'react-router-dom';
import { EVENT_CATEGORIES } from '../data/events';
import { getAllEvents } from '../services/storage';
import EventList from '../components/EventList';
import SmartRecommendations from '../components/SmartRecommendations';

function Home() {
  const allEvents = getAllEvents();
  const upcomingEvents = allEvents.slice(0, 3);

  return (
    <div className="page-container">
      <section className="hero-section">
        <h1>Campus Event Management System</h1>
        <p>
          Discover upcoming college technical talks, workshops, hackathons,
          cultural fests, sports tournaments, and entrepreneurship events in one
          place.
        </p>
        <div className="hero-actions">
          <Link to="/events" className="btn">
            Browse All Events
          </Link>
          <Link to="/saved" className="btn btn-secondary">
            Saved Wishlist
          </Link>
          <Link to="/my-registrations" className="btn btn-secondary">
            My Registrations
          </Link>
        </div>
      </section>

      <section className="section-block">
        <h2>Event Categories</h2>
        <ul className="category-list">
          {EVENT_CATEGORIES.map((category) => (
            <li key={category}>
              <Link
                to={`/events?category=${encodeURIComponent(category)}`}
                className="category-chip"
              >
                {category}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <SmartRecommendations />

      <section className="section-block">
        <div className="section-header">
          <h2>Upcoming Events</h2>
          <Link to="/events">View all {allEvents.length} events &rarr;</Link>
        </div>
        <EventList events={upcomingEvents} />
      </section>
    </div>
  );
}

export default Home;
