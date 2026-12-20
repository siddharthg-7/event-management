import { Link } from 'react-router-dom';
import { sampleEvents, EVENT_CATEGORIES } from '../data/events';
import EventList from '../components/EventList';

function Home() {
  // Show first 3 events as upcoming highlights
  const upcomingEvents = sampleEvents.slice(0, 3);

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
          <Link to="/my-registrations" className="btn btn-secondary">
            My Registrations
          </Link>
        </div>
      </section>

      <section className="section-block">
        <h2>Event Categories</h2>
        {/* TODO (Team Member 1): Link categories directly to filtered Browse Events view */}
        <ul className="category-list">
          {EVENT_CATEGORIES.map((category) => (
            <li key={category} className="category-chip">
              {category}
            </li>
          ))}
        </ul>
      </section>

      <section className="section-block">
        <div className="section-header">
          <h2>Upcoming Events</h2>
          <Link to="/events">View all events &rarr;</Link>
        </div>
        <EventList events={upcomingEvents} />
      </section>
    </div>
  );
}

export default Home;
