const REGISTRATIONS_KEY = 'campus_events_registrations';
const CUSTOM_EVENTS_KEY = 'campus_events_custom_events';

// Sample placeholder registrations so MyRegistrations renders initial content
const SAMPLE_REGISTRATIONS = [
  {
    id: 'reg-sample-1',
    eventId: 'evt-1',
    eventTitle: 'Annual Campus Hackathon: HackSphere 2026',
    eventDate: '2026-03-14',
    eventVenue: 'Main Auditorium & Innovation Lab',
    studentName: 'Aarav Sharma',
    studentEmail: 'aarav.sharma@college.edu',
    rollNumber: 'CS23B104',
    department: 'Computer Science',
    yearOfStudy: '3rd Year',
    status: 'Confirmed (Sample)',
    registeredAt: '2026-02-15T10:30:00.000Z',
  },
];

/**
 * Retrieve all student registrations.
 * TODO (Team Member 2): Read and parse registrations from localStorage under REGISTRATIONS_KEY.
 * Handle JSON parse errors and empty states gracefully.
 */
export function getRegistrations() {
  // Placeholder: returns sample data until localStorage persistence is implemented
  void REGISTRATIONS_KEY;
  return SAMPLE_REGISTRATIONS;
}

/**
 * Save a new event registration.
 * TODO (Team Member 2):
 * 1. Read existing registrations from localStorage.
 * 2. Prevent duplicate registrations (e.g., same eventId + studentEmail or rollNumber).
 * 3. Append the new registration and save back to localStorage.
 * 4. Return { success: boolean, message: string }.
 */
export function saveRegistration(registration) {
  console.log('TODO: Persist registration to localStorage:', registration);
  return {
    success: false,
    message: 'Registration persistence is not implemented yet.',
  };
}

/**
 * Check if a student is already registered for a given event.
 * TODO (Team Member 2): Check localStorage registrations for matching eventId and email/rollNumber.
 */
export function isAlreadyRegistered(eventId, studentEmail) {
  void eventId;
  void studentEmail;
  return false;
}

/**
 * Retrieve organizer-created events from localStorage.
 * TODO (Team Member 3): Load custom events from localStorage under CUSTOM_EVENTS_KEY
 * and merge with sampleEvents where appropriate.
 */
export function getCustomEvents() {
  void CUSTOM_EVENTS_KEY;
  return [];
}

/**
 * Save a newly created event from the Organizer Dashboard.
 * TODO (Team Member 3): Validate event fields, generate a unique ID,
 * and persist the new event to localStorage under CUSTOM_EVENTS_KEY.
 */
export function saveCustomEvent(eventData) {
  console.log('TODO: Persist custom event to localStorage:', eventData);
  return {
    success: false,
    message: 'Organizer event creation is not implemented yet.',
  };
}

/**
 * Get the current registration count for an event.
 * TODO (Team Member 2 / Team Member 3): Compute dynamic count from stored registrations.
 */
export function getRegistrationCountForEvent(eventId) {
  void eventId;
  return 0;
}
