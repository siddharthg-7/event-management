import { useState } from 'react';
import { Link } from 'react-router-dom';
import { EVENT_CATEGORIES } from '../data/events';
import {
  getAllEvents,
  getCustomEvents,
  getRegistrationCountForEvent,
  getRegistrations,
  saveCustomEvent,
} from '../services/storage';

const INITIAL_EVENT_FORM = {
  title: '',
  description: '',
  category: 'Technical',
  date: '',
  time: '',
  venue: '',
  organizer: '',
  capacity: '',
};

function validateEventForm(data) {
  const errors = {};

  if (!data.title.trim() || data.title.trim().length < 3) {
    errors.title = 'Please enter an event title (at least 3 characters).';
  }
  if (!data.description.trim() || data.description.trim().length < 10) {
    errors.description = 'Please enter a description (at least 10 characters).';
  }
  if (!data.category) {
    errors.category = 'Please select a category.';
  }
  if (!data.date) {
    errors.date = 'Please choose an event date.';
  }
  if (!data.time.trim()) {
    errors.time = 'Please enter the event time (e.g. 10:00 AM).';
  }
  if (!data.venue.trim()) {
    errors.venue = 'Please enter the event venue.';
  }
  if (!data.organizer.trim()) {
    errors.organizer = 'Please enter the organizer name.';
  }

  const cap = Number(data.capacity);
  if (!data.capacity || Number.isNaN(cap) || cap <= 0 || !Number.isInteger(cap)) {
    errors.capacity = 'Please enter a valid whole number capacity greater than 0.';
  }

  return errors;
}

function OrganizerDashboard() {
  const [newEvent, setNewEvent] = useState(INITIAL_EVENT_FORM);
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState(null);
  const [events, setEvents] = useState(() => getAllEvents());

  const registrations = getRegistrations();
  const customEventsCount = getCustomEvents().length;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewEvent((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleCreateEvent = (e) => {
    e.preventDefault();
    setFeedback(null);

    const validationErrors = validateEventForm(newEvent);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const result = saveCustomEvent(newEvent);
    setFeedback({
      type: result.success ? 'success' : 'error',
      message: result.message,
    });

    if (result.success) {
      setNewEvent(INITIAL_EVENT_FORM);
      setErrors({});
      setEvents(getAllEvents());
    }
  };

  return (
    <div className="page-container">
      <h1>Organizer Dashboard</h1>
      <p>Manage campus events and track student registrations.</p>

      <div className="stats-grid">
        <div className="stat-box">
          <h3>Total Events</h3>
          <p className="stat-number">{events.length}</p>
        </div>
        <div className="stat-box">
          <h3>Total Registrations</h3>
          <p className="stat-number">{registrations.length}</p>
        </div>
        <div className="stat-box">
          <h3>Organizer Created</h3>
          <p className="stat-number">{customEventsCount}</p>
        </div>
      </div>

      <section className="section-block">
        <h2>Event Registration Overview</h2>
        <div className="table-wrapper">
          <table className="events-table">
            <thead>
              <tr>
                <th>Event</th>
                <th>Category</th>
                <th>Date</th>
                <th>Registrations</th>
              </tr>
            </thead>
            <tbody>
              {events.map((evt) => {
                const count = getRegistrationCountForEvent(evt.id);
                return (
                  <tr key={evt.id}>
                    <td>
                      <Link to={`/events/${evt.id}`}>{evt.title}</Link>
                    </td>
                    <td>{evt.category}</td>
                    <td>{evt.date}</td>
                    <td>
                      {count} / {evt.capacity}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section-block">
        <h2>Create New Event</h2>
        <form className="basic-form" onSubmit={handleCreateEvent} noValidate>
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
            {errors.title && <span className="field-error">{errors.title}</span>}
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
            {errors.description && (
              <span className="field-error">{errors.description}</span>
            )}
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
            {errors.category && (
              <span className="field-error">{errors.category}</span>
            )}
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
              {errors.date && <span className="field-error">{errors.date}</span>}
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
              {errors.time && <span className="field-error">{errors.time}</span>}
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
            {errors.venue && <span className="field-error">{errors.venue}</span>}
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
              {errors.organizer && (
                <span className="field-error">{errors.organizer}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="capacity">Capacity</label>
              <input
                id="capacity"
                name="capacity"
                type="number"
                min="1"
                placeholder="e.g. 100"
                value={newEvent.capacity}
                onChange={handleChange}
              />
              {errors.capacity && (
                <span className="field-error">{errors.capacity}</span>
              )}
            </div>
          </div>

          <button type="submit" className="btn">
            Create Event
          </button>

          {feedback && (
            <div
              className={`alert ${
                feedback.type === 'success' ? 'alert-success' : 'alert-error'
              }`}
            >
              <p>{feedback.message}</p>
              {feedback.type === 'success' && (
                <Link to="/events" className="alert-link">
                  View in Browse Events &rarr;
                </Link>
              )}
            </div>
          )}
        </form>
      </section>
    </div>
  );
}

export default OrganizerDashboard;
