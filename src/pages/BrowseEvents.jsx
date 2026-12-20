import { useState } from 'react';
import { Search } from 'lucide-react';
import { sampleEvents, EVENT_CATEGORIES } from '../data/events';
import EventList from '../components/EventList';

function BrowseEvents() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // TODO (Team Member 1): Implement search filtering by title, description, or organizer.
  // TODO (Team Member 1): Implement category filtering based on selectedCategory.
  // TODO (Team Member 1): Merge custom organizer-created events from storage.js.
  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    console.log('TODO: Filter events by search query:', e.target.value);
  };

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
    console.log('TODO: Filter events by category:', e.target.value);
  };

  // Currently displays all sample events without filtering
  const displayedEvents = sampleEvents;

  return (
    <div className="page-container">
      <h1>Browse Events</h1>
      <p>Explore upcoming campus activities and register to participate.</p>

      <div className="filters-bar">
        <div className="search-input-wrapper">
          <Search size={16} />
          <input
            type="text"
            placeholder="Search events... (TODO: filtering not implemented)"
            value={searchQuery}
            onChange={handleSearchChange}
          />
        </div>

        <select value={selectedCategory} onChange={handleCategoryChange}>
          <option value="All">All Categories</option>
          {EVENT_CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <EventList events={displayedEvents} />
    </div>
  );
}

export default BrowseEvents;
