import React, { useState, useEffect } from 'react';
import EventCard from './EventCard';
import EventForm from './EventForm';
import { eventsAPI } from '../../services/api';

const EventList = () => {
  const [events, setEvents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await eventsAPI.getAll();
      setEvents(response.data.events || []);
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateEvent = () => {
    setEditingEvent(null);
    setShowForm(true);
  };

  const handleEditEvent = (event) => {
    setEditingEvent(event);
    setShowForm(true);
  };

  const handleDeleteEvent = async (eventId) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      try {
        await eventsAPI.delete(eventId);
        setEvents(events.filter(event => event.id !== eventId));
      } catch (error) {
        console.error('Error deleting event:', error);
        alert('Error deleting event');
      }
    }
  };

  const handleFormSubmit = async (eventData) => {
    try {
      if (editingEvent) {
        await eventsAPI.update(editingEvent.id, eventData);
      } else {
        await eventsAPI.create(eventData);
      }
      setShowForm(false);
      setEditingEvent(null);
      fetchEvents();
    } catch (error) {
      console.error('Error saving event:', error);
      alert('Error saving event');
    }
  };

  if (loading) {
    return (
      <div className="p-6 flex justify-center">
        <div className="text-lg text-gray-600">Loading events...</div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Events Management</h1>
        <button
          onClick={handleCreateEvent}
          className="btn-primary flex items-center"
        >
          <span className="mr-2">➕</span>
          Create Event
        </button>
      </div>

      {showForm && (
        <EventForm
          event={editingEvent}
          onSubmit={handleFormSubmit}
          onCancel={() => {
            setShowForm(false);
            setEditingEvent(null);
          }}
        />
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            onEdit={handleEditEvent}
            onDelete={handleDeleteEvent}
          />
        ))}
      </div>

      {events.length === 0 && !showForm && (
        <div className="text-center py-12">
          <div className="text-gray-500 text-lg mb-4">No events found</div>
          <button
            onClick={handleCreateEvent}
            className="btn-primary"
          >
            Create Your First Event
          </button>
        </div>
      )}
    </div>
  );
};

export default EventList;