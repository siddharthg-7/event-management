import { Link } from 'react-router-dom';
import { Calendar } from 'lucide-react';

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <Calendar size={20} />
        <Link to="/">Campus Event Management System</Link>
      </div>
      <nav className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/events">Browse Events</Link>
        <Link to="/saved">Saved Events</Link>
        <Link to="/my-registrations">My Registrations</Link>
        <Link to="/organizer">Organizer Dashboard</Link>
      </nav>
    </header>
  );
}

export default Navbar;
