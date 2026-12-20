import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import BrowseEvents from './pages/BrowseEvents';
import EventDetails from './pages/EventDetails';
import Register from './pages/Register';
import MyRegistrations from './pages/MyRegistrations';
import SavedEvents from './pages/SavedEvents';
import OrganizerDashboard from './pages/OrganizerDashboard';

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/events" element={<BrowseEvents />} />
            <Route path="/events/:id" element={<EventDetails />} />
            <Route path="/register/:id" element={<Register />} />
            <Route path="/saved" element={<SavedEvents />} />
            <Route path="/my-registrations" element={<MyRegistrations />} />
            <Route path="/organizer" element={<OrganizerDashboard />} />
            <Route
              path="*"
              element={
                <div className="page-container">
                  <h1>Page Not Found</h1>
                  <p>The page you requested does not exist.</p>
                  <Link to="/" className="btn">
                    Go to Home
                  </Link>
                </div>
              }
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
