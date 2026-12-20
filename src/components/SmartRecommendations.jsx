import { useMemo, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { STUDENT_INTERESTS } from '../data/events';
import {
  getRecommendedEvents,
  getSelectedInterests,
  saveSelectedInterests,
} from '../services/storage';
import EventList from './EventList';

function SmartRecommendations() {
  const [selectedInterests, setSelectedInterests] = useState(() =>
    getSelectedInterests()
  );

  const toggleInterest = (interest) => {
    const updated = selectedInterests.includes(interest)
      ? selectedInterests.filter((item) => item !== interest)
      : [...selectedInterests, interest];

    setSelectedInterests(updated);
    saveSelectedInterests(updated);
  };

  const recommendedEvents = useMemo(
    () => getRecommendedEvents(selectedInterests, 3),
    [selectedInterests]
  );

  return (
    <section className="section-block recommendations-section">
      <div className="section-header">
        <h2>
          <Sparkles size={18} className="inline-icon" /> Smart Event
          Recommendations
        </h2>
      </div>
      <p className="section-subtitle">
        Select your interests (e.g., AI, Technology) to get personalized
        upcoming event recommendations:
      </p>

      <div className="interest-chips" role="group" aria-label="Student interests">
        {STUDENT_INTERESTS.map((interest) => {
          const isSelected = selectedInterests.includes(interest);
          return (
            <button
              key={interest}
              type="button"
              className={`interest-chip ${isSelected ? 'interest-chip-active' : ''}`}
              onClick={() => toggleInterest(interest)}
              aria-pressed={isSelected}
            >
              {interest}
            </button>
          );
        })}
      </div>

      {recommendedEvents.length === 0 ? (
        <div className="empty-state">
          <p>
            No upcoming events match your selected interests. Try selecting
            additional topics above.
          </p>
        </div>
      ) : (
        <EventList events={recommendedEvents} />
      )}
    </section>
  );
}

export default SmartRecommendations;
