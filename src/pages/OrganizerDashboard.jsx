import { useState } from 'react';
import { sampleEvents, EVENT_CATEGORIES } from '../data/events';

/**
 * Organizer Dashboard for viewing summary stats and creating new events.
 * TODO (Team Member 3):
 * 1. Compute dynamic total events (sampleEvents + custom events from localStorage).
 * 2. Compute dynamic registration counts per event and overall.
 * 3. Validate and persist new events created via the form below.
 * 4. Improve dashboard layout and responsive styling.
 */
function OrganizerDashboard() {
  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    category: 'Technical',
    date: '',
    time: '',
    venue: '',
    organizer: '',
    capacity: '',
  });
  const [feedback, setFeedback] = useState('');

  // Placeholder stats
  const totalSampleEvents = sampleEvents.length;
  const sampleRegistrationCount = 1; // TODO (Team Member 3): Replace with dynamic count from storage

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewEvent((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCreateEvent = (e) => {
    e.preventDefault();
    // TODO (Team Member 3): Validate inputs and call saveCustomEvent(newEvent)
    console.log('TODO: Create new event:', newEvent);
    setFeedback(
      'TODO: Organizer event creation and LocalStorage persistence are not implemented yet.'
    );
  };

  return (
    <div className="page-container">
      <h1>Organizer Dashboard</h1>
      <p>Manage campus events and track student registrations.</p>

      <div className="stats-grid">
        <div className="stat-box">
          <h3>Total Events</h3>
          <p className="stat-number">{totalSampleEvents}</p>
        </div>
        <div className="stat-box">
          <h3>Total Registrations (Sample)</h3>
          <p className="stat-number">{sampleRegistrationCount}</p>
        </div>
      </div>

      <section className="section-block">
        <h2>Create New Event</h2>
        <form className="basic-form" onSubmit={handleCreateEvent}>
          <div className="form-group">
            <label htmlFor="title">Event Title</label>
            <input
              id="title"
              name="title"
              type="text"
              placeholder="Enter event title"
              value={newEvent.title}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              rows="3"
              placeholder="Describe the event"
              value={newEvent.description}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={newEvent.category}
              onChange={handleChange}
            >
              {EVENT_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="date">Date</label>
              <input
                id="date"
                name="date"
                type="date"
                value={newEvent.date}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="time">Time</label>
              <input
                id="time"
                name="time"
                type="text"
                placeholder="e.g. 10:00 AM"
                value={newEvent.time}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="venue">Venue</label>
            <input
              id="venue"
              name="venue"
              type="text"
              placeholder="e.g. Main Auditorium"
              value={newEvent.venue}
              onChange={handleChange}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="organizer">Organizer Name</label>
              <input
                id="organizer"
                name="organizer"
                type="text"
                placeholder="e.g. Coding Club"
                value={newEvent.organizer}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="capacity">Capacity</label>
              <input
                id="capacity"
                name="capacity"
                type="number"
                placeholder="e.g. 100"
                value={newEvent.capacity}
                onChange={handleChange}
              />
            </div>
          </div>

          <button type="submit" className="btn">
            Create Event
          </button>

          {feedback && <p className="status-message">{feedback}</p>}
        </form>
      </section>
    </div>
  );
}

export default OrganizerDashboard;
