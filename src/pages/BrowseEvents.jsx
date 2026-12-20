import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { EVENT_CATEGORIES } from '../data/events';
import { getAllEvents } from '../services/storage';
import EventList from '../components/EventList';

function BrowseEvents() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(
    EVENT_CATEGORIES.includes(initialCategory) ? initialCategory : 'All'
  );

  const allEvents = useMemo(() => getAllEvents(), []);

  const filteredEvents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return allEvents.filter((event) => {
      const matchesCategory =
        selectedCategory === 'All' || event.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!query) return true;

      return (
        event.title.toLowerCase().includes(query) ||
        event.description.toLowerCase().includes(query) ||
        event.organizer.toLowerCase().includes(query) ||
        event.venue.toLowerCase().includes(query)
      );
    });
  }, [allEvents, searchQuery, selectedCategory]);

  const handleCategoryChange = (e) => {
    const nextCategory = e.target.value;
    setSelectedCategory(nextCategory);
    if (nextCategory === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: nextCategory });
    }
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSearchParams({});
  };

  const hasActiveFilters =
    searchQuery.trim() !== '' || selectedCategory !== 'All';

  return (
    <div className="page-container">
      <h1>Browse Events</h1>
      <p>Explore upcoming campus activities and register to participate.</p>

      <div className="filters-bar">
        <div className="search-input-wrapper">
          <Search size={16} />
          <input
            type="text"
            aria-label="Search events"
            placeholder="Search by title, description, venue, or organizer..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <select
          aria-label="Filter by category"
          value={selectedCategory}
          onChange={handleCategoryChange}
        >
          <option value="All">All Categories</option>
          {EVENT_CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div className="results-summary">
        <span>
          Showing {filteredEvents.length} of {allEvents.length} events
        </span>
        {hasActiveFilters && (
          <button
            type="button"
            className="link-button"
            onClick={handleClearFilters}
          >
            Clear filters
          </button>
        )}
      </div>

      <EventList
        events={filteredEvents}
        onClearFilters={hasActiveFilters ? handleClearFilters : null}
      />
    </div>
  );
}

export default BrowseEvents;
