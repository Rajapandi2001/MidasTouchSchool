import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiClock, FiArrowRight } from 'react-icons/fi';

const RecentActivity = ({ activities }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getActivityColor = (type) => {
    switch (type) {
      case 'event': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'video': return 'text-green-600 bg-green-50 border-green-200';
      case 'gallery': return 'text-purple-600 bg-purple-50 border-purple-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'event': return '🎯';
      case 'video': return '🎥';
      case 'gallery': return '🖼️';
      default: return '📝';
    }
  };

  return (
    <div className="space-y-3">
      <AnimatePresence>
        {activities.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-8 text-gray-500"
          >
            No recent activity
          </motion.div>
        ) : (
          activities.map((activity, index) => (
            <motion.div
              key={`${activity.type}-${activity.id}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ x: 5 }}
              className="flex items-center space-x-4 p-4 rounded-lg border border-gray-100 hover:border-blue-200 hover:bg-blue-50 transition-all duration-200 group"
            >
              <div className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center border ${getActivityColor(activity.type)}`}>
                <span className="text-lg">{getActivityIcon(activity.type)}</span>
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900 truncate group-hover:text-blue-600 transition-colors">
                  {activity.title}
                </p>
                <div className="flex items-center text-sm text-gray-500 mt-1">
                  <FiClock size={14} className="mr-1" />
                  {formatDate(activity.date)}
                </div>
              </div>
              
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              >
                <FiArrowRight className="text-gray-400" size={16} />
              </motion.div>
            </motion.div>
          ))
        )}
      </AnimatePresence>

      {activities.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="pt-4 border-t border-gray-200"
        >
          <Link 
            to="/admin/events" 
            className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center justify-center group"
          >
            View All Activities
            <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={14} />
          </Link>
        </motion.div>
      )}
    </div>
  );
};

export default RecentActivity;