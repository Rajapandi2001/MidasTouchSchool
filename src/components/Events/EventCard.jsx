import React from 'react';
import { motion } from 'framer-motion';
import { FiEdit2, FiTrash2, FiCalendar } from 'react-icons/fi';

const EventCard = ({ event, onEdit, onDelete }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden group cursor-pointer h-full flex flex-col"
    >
      {/* Event Header */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-4">
        <div className="flex items-center justify-between text-white">
          <div className="flex items-center space-x-2">
            <FiCalendar size={16} />
            <span className="text-sm font-medium">Event</span>
          </div>
          <span className="text-xs bg-white bg-opacity-20 px-2 py-1 rounded-full">
            {formatDate(event.createdAt)}
          </span>
        </div>
      </div>

      {/* Event Content */}
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
          {event.eventTitle}
        </h3>
        
        {event.eventDescription && (
          <p className="text-gray-600 text-sm mb-3 line-clamp-2 flex-1">
            {event.eventDescription}
          </p>
        )}

        {/* Short Notes */}
        {event.shortNotes && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-3">
            <p className="text-blue-800 text-sm font-medium">Short Notes:</p>
            <p className="text-blue-700 text-sm mt-1">{event.shortNotes}</p>
          </div>
        )}

        {/* Long Notes Preview */}
        {event.longNotes && (
          <div className="text-gray-600 text-xs mb-4 line-clamp-2">
            <span className="font-medium">Details: </span>
            {event.longNotes}
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100 mt-auto">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.stopPropagation();
              onEdit(event);
            }}
            className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center space-x-1"
          >
            <FiEdit2 size={14} />
            <span>Edit</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.stopPropagation();
              onDelete(event.id);
            }}
            className="text-red-600 hover:text-red-700 text-sm font-medium flex items-center space-x-1"
          >
            <FiTrash2 size={14} />
            <span>Delete</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default EventCard;