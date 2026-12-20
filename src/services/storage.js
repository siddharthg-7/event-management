import { sampleEvents } from '../data/events';

const REGISTRATIONS_KEY = 'campus_events_registrations';
const CUSTOM_EVENTS_KEY = 'campus_events_custom_events';
const BOOKMARKS_KEY = 'campus_events_bookmarks';
const INTERESTS_KEY = 'campus_events_interests';

function safeReadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function safeWriteJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

/**
 * Retrieve all student registrations from localStorage.
 */
export function getRegistrations() {
  return safeReadJson(REGISTRATIONS_KEY, []);
}

/**
 * Check if a student is already registered for a given event (by email or roll number).
 */
export function isAlreadyRegistered(eventId, studentEmail, rollNumber = '') {
  const registrations = getRegistrations();
  const normalizedEmail = (studentEmail || '').trim().toLowerCase();
  const normalizedRoll = (rollNumber || '').trim().toLowerCase();

  return registrations.some((reg) => {
    if (reg.eventId !== eventId) return false;
    const sameEmail =
      normalizedEmail &&
      (reg.studentEmail || '').trim().toLowerCase() === normalizedEmail;
    const sameRoll =
      normalizedRoll &&
      (reg.rollNumber || '').trim().toLowerCase() === normalizedRoll;
    return sameEmail || sameRoll;
  });
}

/**
 * Get the current registration count for a specific event.
 */
export function getRegistrationCountForEvent(eventId) {
  const registrations = getRegistrations();
  return registrations.filter((reg) => reg.eventId === eventId).length;
}

/**
 * Save a new event registration to localStorage with duplicate and capacity checks.
 */
export function saveRegistration(registration, eventCapacity = null) {
  if (
    isAlreadyRegistered(
      registration.eventId,
      registration.studentEmail,
      registration.rollNumber
    )
  ) {
    return {
      success: false,
      message:
        'You have already registered for this event with this email or roll number.',
    };
  }

  if (typeof eventCapacity === 'number' && eventCapacity > 0) {
    const currentCount = getRegistrationCountForEvent(registration.eventId);
    if (currentCount >= eventCapacity) {
      return {
        success: false,
        message: 'Registration failed: this event has reached full capacity.',
      };
    }
  }

  const existing = getRegistrations();
  const newRegistration = {
    ...registration,
    id: `reg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    status: 'Confirmed',
    registeredAt: new Date().toISOString(),
  };

  const saved = safeWriteJson(REGISTRATIONS_KEY, [...existing, newRegistration]);
  if (!saved) {
    return {
      success: false,
      message: 'Unable to save registration to browser storage.',
    };
  }

  return {
    success: true,
    message: 'Registration confirmed! You can view it under My Registrations.',
    registration: newRegistration,
  };
}

/**
 * Remove a registration by ID.
 */
export function cancelRegistration(registrationId) {
  const existing = getRegistrations();
  const updated = existing.filter((reg) => reg.id !== registrationId);
  safeWriteJson(REGISTRATIONS_KEY, updated);
  return updated;
}

/**
 * Retrieve organizer-created events from localStorage.
 */
export function getCustomEvents() {
  return safeReadJson(CUSTOM_EVENTS_KEY, []);
}

/**
 * Retrieve all events (sample events + organizer-created custom events).
 */
export function getAllEvents() {
  const customEvents = getCustomEvents();
  return [...sampleEvents, ...customEvents];
}

/**
 * Find a single event by ID across sample and custom events.
 */
export function getEventById(eventId) {
  return getAllEvents().find((event) => event.id === eventId) || null;
}

/**
 * Save a newly created event from the Organizer Dashboard to localStorage.
 */
export function saveCustomEvent(eventData) {
  const existing = getCustomEvents();
  const newEvent = {
    id: `evt-${Date.now()}`,
    title: eventData.title.trim(),
    description: eventData.description.trim(),
    category: eventData.category,
    date: eventData.date,
    time: eventData.time.trim(),
    venue: eventData.venue.trim(),
    organizer: eventData.organizer.trim(),
    capacity: Number(eventData.capacity),
  };

  const saved = safeWriteJson(CUSTOM_EVENTS_KEY, [...existing, newEvent]);
  if (!saved) {
    return {
      success: false,
      message: 'Unable to save event to browser storage.',
    };
  }

  return {
    success: true,
    message: `Event "${newEvent.title}" created successfully!`,
    event: newEvent,
  };
}

/**
 * Bookmark / Wishlist helpers.
 */
export function getBookmarks() {
  return safeReadJson(BOOKMARKS_KEY, []);
}

export function isBookmarked(eventId) {
  return getBookmarks().includes(eventId);
}

export function toggleBookmark(eventId) {
  const existing = getBookmarks();
  const updated = existing.includes(eventId)
    ? existing.filter((id) => id !== eventId)
    : [...existing, eventId];
  safeWriteJson(BOOKMARKS_KEY, updated);
  return updated;
}

/**
 * Student interest preferences for Smart Event Recommendations.
 */
export function getSelectedInterests() {
  return safeReadJson(INTERESTS_KEY, ['AI', 'Technology']);
}

export function saveSelectedInterests(interests) {
  safeWriteJson(INTERESTS_KEY, interests);
  return interests;
}

/**
 * Parse an event's date + time string into a Date object.
 */
export function parseEventDateTime(dateStr, timeStr = '09:00 AM') {
  if (!dateStr) return null;
  const match = /^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i.exec((timeStr || '').trim());
  let hours = 9;
  let minutes = 0;

  if (match) {
    hours = parseInt(match[1], 10);
    minutes = parseInt(match[2], 10);
    const meridiem = (match[3] || '').toUpperCase();
    if (meridiem === 'PM' && hours < 12) hours += 12;
    if (meridiem === 'AM' && hours === 12) hours = 0;
  }

  const [year, month, day] = dateStr.split('-').map(Number);
  if (!year || !month || !day) return null;
  return new Date(year, month - 1, day, hours, minutes, 0, 0);
}

const INTEREST_KEYWORDS = {
  AI: ['ai', 'machine learning', 'data science', 'neural', 'hackathon'],
  Technology: ['tech', 'software', 'coding', 'web', 'cloud', 'devops', 'ai', 'technical', 'hackathon'],
  'Web Development': ['web', 'react', 'full-stack', 'api', 'javascript', 'frontend'],
  Hackathon: ['hackathon', 'coding marathon', 'hacksphere'],
  Workshop: ['workshop', 'bootcamp', 'hands-on'],
  'Cloud & DevOps': ['cloud', 'devops', 'docker', 'ci/cd'],
  'Competitive Programming': ['competitive programming', 'algorithm', 'coderush', 'coding'],
  Cultural: ['cultural', 'music', 'dance', 'art', 'drama'],
  Sports: ['sports', 'badminton', 'football', 'tournament', 'athletics'],
  Entrepreneurship: ['entrepreneurship', 'startup', 'pitch', 'investor', 'e-cell'],
};

/**
 * Recommend upcoming events matching the student's selected interests.
 */
export function getRecommendedEvents(interests, limit = 6) {
  const allEvents = getAllEvents();
  const now = Date.now();
  const upcoming = allEvents
    .filter((evt) => {
      const dt = parseEventDateTime(evt.date, evt.time);
      return dt && dt.getTime() > now;
    })
    .sort((a, b) => {
      const da = parseEventDateTime(a.date, a.time)?.getTime() || 0;
      const db = parseEventDateTime(b.date, b.time)?.getTime() || 0;
      return da - db;
    });

  if (!interests || interests.length === 0) {
    return upcoming.slice(0, limit);
  }

  const scored = upcoming
    .map((event) => {
      const searchable = `${event.title} ${event.description} ${event.category} ${event.organizer}`.toLowerCase();
      let score = 0;

      interests.forEach((interest) => {
        if (event.category.toLowerCase() === interest.toLowerCase()) {
          score += 3;
        }
        const keywords = INTEREST_KEYWORDS[interest] || [interest.toLowerCase()];
        keywords.forEach((kw) => {
          if (searchable.includes(kw)) {
            score += 1;
          }
        });
      });

      return { event, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((item) => item.event);
}
