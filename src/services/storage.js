import { sampleEvents } from '../data/events';

const REGISTRATIONS_KEY = 'campus_events_registrations';
const CUSTOM_EVENTS_KEY = 'campus_events_custom_events';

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
