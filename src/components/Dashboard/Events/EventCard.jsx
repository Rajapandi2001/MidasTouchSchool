import React from 'react';

const EventCard = ({ event, onEdit, onDelete }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (timeString) => {
    return new Date(`2000-01-01T${timeString}`).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="card hover:shadow-lg transition-shadow duration-200">
      {event.image_path && (
        <img
          src={`http://localhost:8000${event.image_path}`}
          alt={event.title}
          className="w-full h-48 object-cover rounded-t-lg mb-4"
        />
      )}
      
      <div className="flex-1">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{event.title}</h3>
        
        {event.description && (
          <p className="text-gray-600 mb-4 line-clamp-2">{event.description}</p>
        )}
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-500">
            <span className="mr-2">📅</span>
            {formatDate(event.event_date)} at {formatTime(event.event_time)}
          </div>
          
          {event.location && (
            <div className="flex items-center text-sm text-gray-500">
              <span className="mr-2">📍</span>
              {event.location}
            </div>
          )}
        </div>
        
        <div className="flex justify-between items-center pt-4 border-t border-gray-200">
          <span className="text-sm text-gray-500">
            Created: {new Date(event.created_at).toLocaleDateString()}
          </span>
          
          <div className="flex space-x-2">
            <button
              onClick={() => onEdit(event)}
              className="text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(event.id)}
              className="text-red-600 hover:text-red-700 text-sm font-medium"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventCard;