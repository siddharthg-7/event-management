# Campus Event Management System

A starter React web application for the **RepoRevive 90-Minute Development Challenge**. This repository provides the foundational routing, page structure, sample event dataset, and placeholder services so teams can immediately collaborate on building the core campus event management features.

---

## 1. Project Introduction

The **Campus Event Management System** is a centralized, client-side web application built with React and Vite. It is designed to help college students discover campus events, inspect event details, register for activities, and allow campus organizers to publish new events—all persisted locally in the browser using `localStorage`.

---

## 2. Problem Statement

College event information is scattered across WhatsApp groups, social media platforms, and physical notice boards. Because there is no single source of truth, students frequently miss technical talks, workshops, hackathons, competitions, and cultural activities.

---

## 3. Project Objectives

- Provide a single, centralized platform for discovering upcoming college events.
- Allow students to search and filter events by category.
- Display clear event details including schedule, venue, organizer, and seat availability.
- Enable students to register for events and view their registrations.
- Provide an Organizer Dashboard for tracking event counts and creating new events.
- Maintain clean component boundaries so multiple team members can work in parallel.

---

## 4. Target Users

- **Students:** Browse upcoming events, filter by interest, view details, register, and track their registrations.
- **Student Organizers / Club Leads:** Monitor total events and registration counts, and publish new campus events.

---

## 5. Technology Stack

- **React 18** – Component-based UI library
- **Vite** – Fast development server and bundler
- **JavaScript (ES6+)** – Application logic
- **CSS** – Minimal starter styling (`src/index.css`)
- **React Router (`react-router-dom`)** – Client-side routing
- **LocalStorage** – Browser-based data persistence (no backend required)
- **Lucide React** – Lightweight icon library

---

## 6. Installation and Setup

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd event
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. Open the local URL shown in the terminal (typically `http://localhost:5173`) in your browser.

---

## 7. Commands to Run

| Command | Description |
| --- | --- |
| `npm install` | Install all project dependencies |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

---

## 8. Folder Structure

```text
event/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── components/
    │   ├── Navbar.jsx             # Top navigation bar
    │   ├── EventCard.jsx          # Individual event summary card
    │   ├── EventList.jsx          # Grid/list wrapper for event cards
    │   └── RegistrationForm.jsx   # Student event registration form
    ├── pages/
    │   ├── Home.jsx               # Home dashboard
    │   ├── BrowseEvents.jsx       # Event listing with search & category UI
    │   ├── EventDetails.jsx       # Full event information page
    │   ├── Register.jsx           # Event registration page
    │   ├── MyRegistrations.jsx    # Student's registered events view
    │   └── OrganizerDashboard.jsx # Organizer stats & event creation form
    ├── data/
    │   └── events.js              # Sample campus events & categories
    ├── services/
    │   └── storage.js             # LocalStorage service (starter placeholders)
    ├── App.jsx                    # Route definitions and layout shell
    ├── main.jsx                   # React entry point
    └── index.css                  # Minimal starter styles
```

---

## 9. Architecture Explanation

- **Routing Layer (`src/App.jsx`):** Uses `BrowserRouter`, `Routes`, and `Route` from `react-router-dom` to map URLs to the 6 core pages, wrapped by a persistent `Navbar`.
- **Data Layer (`src/data/events.js`):** Exports `EVENT_CATEGORIES` and `sampleEvents` containing 9 realistic campus events across 6 categories.
- **Service Layer (`src/services/storage.js`):** Centralizes all `localStorage` read/write operations for student registrations and organizer-created events. Currently contains placeholder implementations with `TODO` markers.
- **Presentation Layer (`src/components/` & `src/pages/`):** Separates reusable UI pieces (`EventCard`, `EventList`, `RegistrationForm`, `Navbar`) from route-level pages.

---

## 10. Description of Every Page

1. **Home Dashboard (`/`) – `Home.jsx`**
   - Displays the application name, introduction, navigation links, sample event categories, and a preview of upcoming events.
2. **Browse Events (`/events`) – `BrowseEvents.jsx`**
   - Displays all events using `EventList` and `EventCard`, alongside a search input and category dropdown.
3. **Event Details (`/events/:id`) – `EventDetails.jsx`**
   - Displays the selected event's title, full description, date, time, venue, organizer, capacity/registration info, and a link to register.
4. **Event Registration (`/register/:id`) – `Register.jsx`**
   - Displays a summary of the selected event and renders `RegistrationForm` with fields for Student Name, Student Email, Roll Number, Department, and Year of Study.
5. **My Registrations (`/my-registrations`) – `MyRegistrations.jsx`**
   - Lists the student's registered events, shows registration status, and provides an expandable details view.
6. **Organizer Dashboard (`/organizer`) – `OrganizerDashboard.jsx`**
   - Displays total event count, sample registration count, and a form layout to create a new event.

---

## 11. Initial Features to Implement

Participants must complete the following intentionally unfinished features (marked with `TODO` comments in the codebase):

1. **Search Functionality (`BrowseEvents.jsx`):** Filter events dynamically by title, description, or organizer as the user types.
2. **Category Filtering (`BrowseEvents.jsx`):** Filter events by the selected category dropdown (and support "All Categories").
3. **Event Registration Submission (`RegistrationForm.jsx`):** Handle form submission and connect it to `storage.js`.
4. **Form Validation (`RegistrationForm.jsx` & `OrganizerDashboard.jsx`):** Validate required fields, email format, and numeric capacity before submission.
5. **Registration Persistence (`storage.js` & `MyRegistrations.jsx`):** Save registrations to `localStorage` and load them in `MyRegistrations`.
6. **Duplicate Registration Prevention (`storage.js` & `RegistrationForm.jsx`):** Prevent the same student (by email or roll number) from registering twice for the same event.
7. **Dynamic Registration Counts (`storage.js`, `EventDetails.jsx`, `OrganizerDashboard.jsx`):** Calculate actual registration counts per event and overall from `localStorage`.
8. **Organizer Event Creation (`OrganizerDashboard.jsx`, `storage.js`, `BrowseEvents.jsx`):** Save newly created events to `localStorage` and merge them with `sampleEvents` across the app.
9. **Empty and Error States (`EventList.jsx`, `EventDetails.jsx`, `MyRegistrations.jsx`):** Display clear messages when search results are empty, no registrations exist, or an event ID is invalid.
10. **Responsive Styling (`index.css`):** Improve layout responsiveness for mobile, tablet, and desktop screens.

---

## 12. Event Data Structure

Each event object in `src/data/events.js` follows this schema:

```js
{
  id: 'evt-1',
  title: 'Annual Campus Hackathon: HackSphere 2026',
  description: 'A 24-hour coding marathon...',
  category: 'Hackathon', // Technical | Workshop | Hackathon | Cultural | Sports | Entrepreneurship
  date: '2026-03-14',
  time: '09:00 AM',
  venue: 'Main Auditorium & Innovation Lab',
  organizer: 'ACM Student Chapter',
  capacity: 150
}
```

---

## 13. Registration Workflow

1. Student navigates to **Browse Events** (`/events`) or **Home** (`/`) and clicks **View Details** or **Register** on an event card.
2. On **Event Registration** (`/register/:id`), the student fills in Name, Email, Roll Number, Department, and Year of Study.
3. On submit:
   - Validate all fields are present and email is valid.
   - Check `isAlreadyRegistered(eventId, studentEmail)` to prevent duplicate registration.
   - Check if event capacity has been reached (optional guard using `getRegistrationCountForEvent`).
   - Persist registration via `saveRegistration()` into `localStorage`.
4. Student navigates to **My Registrations** (`/my-registrations`) to see the newly added registration and inspect its details.

---

## 14. Organizer Workflow

1. Organizer navigates to **Organizer Dashboard** (`/organizer`).
2. Views total events and total registrations across the platform.
3. Fills out the **Create New Event** form (Title, Description, Category, Date, Time, Venue, Organizer Name, Capacity).
4. On submit:
   - Validate all event fields.
   - Generate a unique ID and save via `saveCustomEvent()` into `localStorage`.
5. The newly created event appears in **Browse Events**, **Home**, and **Event Details**.

---

## 15. Functional Acceptance Criteria

- [ ] Typing in the search bar filters the displayed events in real time.
- [ ] Selecting a category filters the events list, and works in combination with the search query.
- [ ] Submitting the registration form with invalid/empty fields shows clear validation errors.
- [ ] Valid registrations are saved to `localStorage` and remain after page refresh.
- [ ] Attempting to register again for the same event with the same email/roll number is blocked with a clear message.
- [ ] `My Registrations` displays all persisted registrations and handles the empty state cleanly.
- [ ] `Event Details` and `Organizer Dashboard` display accurate dynamic registration counts.
- [ ] Creating a new event in `Organizer Dashboard` persists it to `localStorage` and makes it visible on `Browse Events` and `Event Details`.
- [ ] All pages are usable on both desktop and mobile viewports.

---

## 16. Suggested Development Order

1. **Storage Layer (`src/services/storage.js`):** Implement `getRegistrations`, `saveRegistration`, `isAlreadyRegistered`, `getCustomEvents`, `saveCustomEvent`, and `getRegistrationCountForEvent`.
2. **Browse & Filter (`BrowseEvents.jsx`, `EventList.jsx`, `EventCard.jsx`):** Implement search, category filtering, custom event merging, and empty states.
3. **Registration Flow (`RegistrationForm.jsx`, `MyRegistrations.jsx`):** Implement validation, submission, duplicate prevention, and persisted display.
4. **Organizer Flow (`OrganizerDashboard.jsx`, `EventDetails.jsx`):** Implement event creation, validation, and dynamic registration counts.
5. **UI & Responsiveness (`index.css`):** Polish layout, form feedback, and mobile breakpoints.

---

## 17. GitHub Contribution Workflow

This repository is structured so up to 3 team members can work in parallel with minimal merge conflicts:

- **Team Member 1 – Event Listing & Cards:**
  - Files: `src/pages/BrowseEvents.jsx`, `src/components/EventList.jsx`, `src/components/EventCard.jsx`, `src/pages/Home.jsx`
  - Tasks: Search, category filtering, empty states, card layout.
- **Team Member 2 – Registration Functionality:**
  - Files: `src/components/RegistrationForm.jsx`, `src/pages/Register.jsx`, `src/pages/MyRegistrations.jsx`, registration functions in `src/services/storage.js`
  - Tasks: Form validation, `localStorage` persistence, duplicate prevention, registration details view.
- **Team Member 3 – Organizer Dashboard & UI Improvements:**
  - Files: `src/pages/OrganizerDashboard.jsx`, `src/pages/EventDetails.jsx`, custom event functions in `src/services/storage.js`, `src/index.css`
  - Tasks: Event creation, dynamic counts, responsive CSS styling.

**Recommended Git Workflow:**
1. Create a feature branch from `main` (e.g., `git checkout -b feat/search-filter`).
2. Commit small, focused changes with clear commit messages.
3. Pull latest `main` before opening a Pull Request to resolve any conflicts early.

---

## 18. Testing Instructions

1. Start the app with `npm run dev`.
2. Verify all routes load without console errors:
   - `/`
   - `/events`
   - `/events/evt-1`
   - `/register/evt-1`
   - `/my-registrations`
   - `/organizer`
3. Test **Search & Filter** on `/events` with matching and non-matching queries.
4. Test **Registration** on `/register/evt-1` with empty fields, valid fields, and duplicate submissions; refresh the page and verify `/my-registrations` retains the data.
5. Test **Organizer Event Creation** on `/organizer`; verify the new event appears on `/events` and persists across reloads.
6. Run `npm run build` to confirm there are no production build or bundling errors.
#   e v e n t - m a n a g e m e n t  
 